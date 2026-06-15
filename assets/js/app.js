/* ============================================================
   AURA · 应用主逻辑（eos3chat 小程序版）
   渲染 + 视图切换 + 交互（购物车 / 详情 / 钱包身份 / 收藏 / 搜索 / 吐司）
   身份来自宿主钱包（eos3.nostr.getPublicKey）；支付走 eos3.pay（待信封定稿）。
   ============================================================ */
(() => {
  const { CATEGORIES, PRODUCTS } = window.AURA_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = (n) => n.toLocaleString('zh-CN');
  const L = window.I18N;
  const t = (key, vars) => L ? L.t(key, vars) : key;
  const catName = (id) => (L ? L.cat(id) : (CATEGORIES.find(c => c.id === id) || {}).name) || '';
  const bridge = () => (window.eos3 && window.eos3.isAvailable()) ? window.eos3 : null;
  const RW = window.RWA;
  const userKey = () => { const u = Store.currentUser(); return u ? u.npub : 'guest'; };
  const FREE_SHIP_AT = 299;
  const SHIPPING_FEE = 15;
  const EXSAT_CHAIN = { name: 'exSat Mainnet', chainId: '0x1c20', chainIdDec: 7200, rpcUrl: 'https://evm.exsat.network', explorer: 'https://scan.exsat.network' };
  const STABLE_RATE_CNY = 7.2;
  const STABLE_KEY = 'aura_stablecoin_asset';
  const ZERO_ADDR = '0x0000000000000000000000000000000000000000';
  const STABLECOINS = [
    { id: 'USDT', decimals: 6, chain: EXSAT_CHAIN.name, chainId: EXSAT_CHAIN.chainId, contract: ZERO_ADDR, receiver: ZERO_ADDR },
    { id: 'USDC', decimals: 6, chain: EXSAT_CHAIN.name, chainId: EXSAT_CHAIN.chainId, contract: ZERO_ADDR, receiver: ZERO_ADDR },
    { id: 'FDUSD', decimals: 18, chain: EXSAT_CHAIN.name, chainId: EXSAT_CHAIN.chainId, contract: ZERO_ADDR, receiver: ZERO_ADDR },
  ];

  const shippingFor = (total) => total >= FREE_SHIP_AT ? 0 : SHIPPING_FEE;
  const stableAssetId = () => localStorage.getItem(STABLE_KEY) || 'USDT';
  const setStableAsset = (id) => { if (STABLECOINS.some(c => c.id === id)) localStorage.setItem(STABLE_KEY, id); };
  const configuredCoin = (coin) => {
    const cfg = ((window.AURA_PAYMENT_CONFIG || {}).stablecoins || {})[coin.id] || {};
    return { ...coin, ...cfg, id: coin.id, chain: cfg.chain || coin.chain, chainId: cfg.chainId || coin.chainId };
  };
  const stableCoin = () => configuredCoin(STABLECOINS.find(c => c.id === stableAssetId()) || STABLECOINS[0]);
  const isRealAddress = (addr) => /^0x[a-fA-F0-9]{40}$/.test(addr || '') && String(addr).toLowerCase() !== ZERO_ADDR;
  const shortAddr = (addr) => addr && addr.length > 16 ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : (addr || '');
  const stableAmount = (total) => (Math.max(0.01, Math.ceil((total / STABLE_RATE_CNY) * 100) / 100)).toFixed(2);
  const normalizeChainId = (chainId) => {
    if (typeof chainId === 'number') return `0x${chainId.toString(16)}`;
    if (/^\d+$/.test(String(chainId || ''))) return `0x${Number(chainId).toString(16)}`;
    return String(chainId || '').toLowerCase();
  };
  const stableUnits = (amount, decimals) => {
    const [whole, fraction = ''] = String(amount).split('.');
    return BigInt(`${whole}${fraction.padEnd(decimals, '0').slice(0, decimals)}`.replace(/^0+/, '') || '0');
  };
  const pad64 = (hex) => hex.replace(/^0x/, '').padStart(64, '0');
  const encodeStableTransfer = (receiver, amount, decimals) =>
    `0xa9059cbb${pad64(receiver)}${pad64(stableUnits(amount, decimals).toString(16))}`;
  const stablePaymentRecord = (coin, payable, status, payer = '', txHash = '') => ({
    method: 'stablecoin',
    intentId: `PAY-${Date.now().toString().slice(-8)}`,
    asset: coin.id,
    amount: stableAmount(payable),
    chain: coin.chain,
    chainId: coin.chainId,
    receiver: isRealAddress(coin.receiver) ? coin.receiver : '',
    payer,
    txHash,
    status,
  });
  const stableTxEnvelope = (coin, payable) => {
    if (!isRealAddress(coin.contract) || !isRealAddress(coin.receiver)) return null;
    const amount = stableAmount(payable);
    return {
      to: coin.contract,
      value: '0x0',
      data: encodeStableTransfer(coin.receiver, amount, coin.decimals),
      chainId: coin.chainId,
    };
  };

  /* ---------- 图标 ---------- */
  const I = {
    search: '<path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3"/>',
    user: '<path d="M20 21a8 8 0 1 0-16 0"/><circle cx="12" cy="7" r="4"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 5 4.5 4.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    box: '<path d="m21 8-9-5-9 5 9 5 9-5ZM3 8v8l9 5 9-5V8M12 13v8"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h16a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><circle cx="17" cy="13" r="1"/>',
    spark: '<path d="M12 2v6m0 8v6M2 12h6m8 0h6"/>',
    truck: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    pin: '<path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
  const svg = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I[name]}</svg>`;
  const stars = (r) => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));

  /* ---------- 图片 ---------- */
  const imgURL = (kw, lock, w = 600, h = 750) => `https://loremflickr.com/${w}/${h}/${encodeURIComponent(kw)}?lock=${lock}`;
  const imgFb = (lock, w = 600, h = 750) => `https://picsum.photos/seed/aura${lock}/${w}/${h}`;
  window.imgErr = (el) => { el.onerror = null; el.src = el.dataset.fb; el.classList.add('loaded'); };
  const imgTag = (kw, lock, w, h, cls = '') => `<img class="${cls}" alt="" loading="lazy" src="${imgURL(kw, lock, w, h)}" data-fb="${imgFb(lock, w, h)}" onload="this.classList.add('loaded')" onerror="imgErr(this)">`;

  const tagClass = { '热销': 'hot', '新品': 'new', '限量': 'ltd', '经典': 'classic' };
  const TAG_LABELS = {
    'zh-CN': { '热销': '热销', '新品': '新品', '限量': '限量', '经典': '经典' },
    'zh-TW': { '热销': '熱銷', '新品': '新品', '限量': '限量', '经典': '經典' },
    en: { '热销': 'Hot', '新品': 'New', '限量': 'Limited', '经典': 'Classic' },
    ja: { '热销': '人気', '新品': '新着', '限量': '限定', '经典': '定番' },
    ko: { '热销': '인기', '新品': '신상', '限量': '한정', '经典': '클래식' },
    vi: { '热销': 'Bán chạy', '新品': 'Mới', '限量': 'Giới hạn', '经典': 'Cổ điển' },
    fr: { '热销': 'Populaire', '新品': 'Nouveau', '限量': 'Limité', '经典': 'Classique' },
    th: { '热销': 'ขายดี', '新品': 'ใหม่', '限量': 'จำกัด', '经典': 'คลาสสิก' },
  };
  const tagLabel = (tag) => (TAG_LABELS[(L && L.locale) || 'zh-CN'] || TAG_LABELS['zh-CN'])[tag] || tag;
  const zhTwChars = {
    选: '選', 产: '產', 线: '線', 纤: '纖', 维: '維', 轻: '輕', 绒: '絨', 针: '針', 织: '織',
    开: '開', 丝: '絲', 阔: '闊', 裤: '褲', 乐: '樂', 鞋: '鞋', 鹅: '鵝', 防: '防',
    泼: '潑', 缎: '緞', 衬: '襯', 头: '頭', 戴: '戴', 机: '機', 显: '顯', 键: '鍵',
    盘: '盤', 钛: '鈦', 属: '屬', 线: '線', 实: '實', 蜡: '蠟', 烛: '燭', 礼: '禮',
    极: '極', 简: '簡', 灯: '燈', 哑: '啞', 烟: '煙', 酰: '醯', 液: '液', 雪: '雪',
    单: '單', 冲: '沖', 啡: '啡', 豆: '豆', 级: '級', 榨: '榨', 盒: '盒', 乌: '烏',
    龙: '龍', 金: '金', 项: '項', 链: '鏈', 通: '通', 勤: '勤', 托: '托', 包: '包',
    框: '框', 镜: '鏡', 蚕: '蠶', 巾: '巾', 香: '香', 薰: '薰', 钱: '錢', 蓝: '藍',
    牙: '牙', 音: '音', 箱: '箱', 复: '復', 新: '新', 销: '銷', 经: '經', 典: '典',
    限: '限', 量: '量', 订: '訂', 购: '購', 赠: '贈', 证: '證', 触: '觸', 优: '優',
    无: '無', 净: '淨', 含: '含', 质: '質', 设: '設', 备: '備', 电: '電', 脑: '腦',
    内: '內', 胶: '膠', 底: '底', 铝: '鋁', 合: '合', 轴: '軸', 续: '續', 航: '航',
    壳: '殼', 体: '體', 压: '壓', 稳: '穩', 准: '準', 礼: '禮', 码: '碼', 产: '產',
    颜: '顏', 色: '色', 材: '材', 产: '產', 地: '地', 尺: '尺', 寸: '寸', 规: '規',
    格: '格', 工: '工', 艺: '藝', 夹: '夾', 层: '層', 图: '圖', 数: '數', 据: '據',
    动: '動', 纺: '紡', 坠: '墜', 间: '間', 带: '帶', 流: '流', 泽: '澤', 从: '從',
    到: '到', 处: '處', 纺: '紡', 携: '攜', 无: '無', 欧: '歐', 装: '裝', 红: '紅',
    温: '溫', 洁: '潔', 榄: '欖', 鉴: '鑑', 约: '約', 阳: '陽', 线: '線', 喷: '噴',
    壶: '壺', 厨: '廚', 编: '編', 毯: '毯', 毛: '毛', 湿: '濕', 扩: '擴', 风: '風',
    干: '乾', 刘: '劉', 养: '養', 浓: '濃', 缩: '縮', 面: '麵', 蜂: '蜂', 银: '銀',
    珍: '珍', 珠: '珠', 腰: '腰', 瑜: '瑜', 伽: '伽', 垫: '墊', 竞: '競', 跑: '跑',
    冲: '衝', 锋: '鋒', 跳: '跳', 绳: '繩', 钢: '鋼', 杖: '杖', 威: '威', 士: '士',
    忌: '忌', 年: '年', 波: '波', 尔: '爾', 干: '乾', 红: '紅', 葡: '葡', 萄: '萄',
    酒: '酒', 纯: '純', 酿: '釀', 清: '清', 比: '比', 利: '利', 时: '時', 饮: '飲',
    绿: '綠',
  };
  const toTraditional = (text) => String(text || '').replace(/[\u4e00-\u9fff]/g, (ch) => zhTwChars[ch] || ch);
  const localeCode = () => (L && L.locale) || 'zh-CN';
  const isZh = () => localeCode() === 'zh-CN' || localeCode() === 'zh-TW';
  const localText = (text) => (localeCode() === 'zh-TW' ? toTraditional(text) : text);
  const productName = (p) => {
    if (!p) return 'AURA';
    if (localeCode() === 'zh-CN') return p.name || p.en || 'AURA';
    if (localeCode() === 'zh-TW') return toTraditional(p.name || p.en || 'AURA');
    return p.en || p.name || 'AURA';
  };
  const productSub = (p) => isZh() ? (p.en || '') : catName(p.cat);
  const productDesc = (p) => localeCode() === 'zh-CN' ? (p.desc || '') : t('productDescGeneric', { name: productName(p), category: catName(p.cat) });
  const productHighlights = (p) => isZh()
    ? (localeCode() === 'zh-CN' ? (p.highlights || []) : ['qualityChecked', 'rwaReward', 'fastDispatch', 'afterSales'].map((key) => t(`productHighlights.${key}`)))
    : ['qualityChecked', 'rwaReward', 'fastDispatch', 'afterSales'].map((key) => t(`productHighlights.${key}`));
  const productSpecs = (p) => {
    if (localeCode() === 'zh-CN') return p.specs || {};
    return {
      [t('specCategory')]: catName(p.cat),
      [t('specFulfillment')]: t('trustFastText'),
      [t('specReward')]: `${Math.round(RW.rate() * 100)}% ${RW.symbol()}`,
      [t('specAfterSales')]: t('aftersaleValue'),
    };
  };

  /* ---------- 卡片 ---------- */
  function productCard(p) {
    const tags = (p.tags || []).map(t => `<span class="tag ${tagClass[t] || ''}">${tagLabel(t)}</span>`).join('');
    const wished = Store.inWish(p.id) ? 'active' : '';
    const disc = p.orig ? `<span class="discount">-${Math.round((1 - p.price / p.orig) * 100)}%</span>` : '';
    const orig = p.orig ? `<span class="price-orig">${fmt(p.orig)}</span>` : '';
    return `
    <article class="card" data-open="${p.id}">
      <div class="card-media">
        ${tags ? `<div class="card-tags">${tags}</div>` : ''}
        <button class="wish ${wished}" data-wish="${p.id}" aria-label="${t('wish')}">${svg('heart')}</button>
        ${imgTag(p.img, p._lock, 600, 750)}
        <button class="quick-add" data-add="${p.id}">${svg('bag')} ${t('addToCart')}</button>
      </div>
      <div class="card-body">
        <div class="card-cat">${catName(p.cat)}</div>
        <h3 class="card-name">${productName(p)}</h3>
        <div class="card-en">${productSub(p)}</div>
        <div class="card-meta"><span class="stars">${stars(p.rating)}</span> ${p.rating} · ${t('sold', { count: fmt(p.sold) })}</div>
        <div class="card-price"><span class="price">${fmt(p.price)}</span>${orig}${disc}</div>
        <div class="card-reward">${svg('spark')} ${t('buyReward', { tokens: fmt(Math.round(RW.estTokens(p.price))), symbol: RW.symbol() })}</div>
      </div>
    </article>`;
  }

  function renderCategories() {
    const order = ['fashion', 'tech', 'home', 'beauty', 'gourmet', 'accessory'];
    $('#catGrid').innerHTML = order.map((id, i) => {
      const c = CATEGORIES.find(x => x.id === id);
      return `<div class="cat-card reveal ${i === 0 ? 'tall' : ''}" data-cat="${c.id}">
        ${imgTag(c.img, 500 + c.img.length, 700, 900)}
        <div class="cat-info"><div class="en">${c.en}</div><div class="cn">${catName(c.id)}</div></div>
        <div class="go">${svg('arrow')}</div>
      </div>`;
    }).join('');
  }
  function renderNewArrivals() {
    const items = PRODUCTS.filter(p => (p.tags || []).includes('新品')).slice(0, 4);
    const pool = items.length >= 4 ? items : PRODUCTS.slice(0, 4);
    $('#newArrivals').innerHTML = pool.map((p, i) => `<div class="reveal d${(i % 4) + 1}">${productCard(p)}</div>`).join('');
  }
  let bestFilter = 'all';
  function renderBest() {
    const list = bestFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === bestFilter);
    const sorted = [...list].sort((a, b) => b.sold - a.sold).slice(0, 8);
    $('#bestGrid').innerHTML = sorted.map((p, i) => `<div class="reveal d${(i % 4) + 1}">${productCard(p)}</div>`).join('');
    observeReveal();
  }
  function renderFilterBar() {
    const chips = [{ id: 'all', name: t('catsAll') }, ...CATEGORIES.map(c => ({ ...c, name: catName(c.id) }))];
    $('#filterBar').innerHTML = chips.map(c => `<button class="chip ${c.id === bestFilter ? 'active' : ''}" data-filter="${c.id}">${c.name}</button>`).join('');
  }

  /* ---------- 视图 ---------- */
  function showView(name) { $$('.view').forEach(v => v.classList.toggle('active', v.id === name)); updateMobileNav(name); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function updateMobileNav(name) {
    const map = { homeView: '[data-home]', browseView: '[data-viewall]', tokenView: '[data-token]', profileView: '[data-profile]', cart: '[data-open-cart]' };
    $$('.mobile-tabbar button').forEach((btn) => btn.classList.toggle('is-active', btn.matches(map[name] || '')));
  }
  function goBrowse(list, title, crumb) {
    $('#browseTitle').textContent = title;
    $('#browseCrumb').innerHTML = `<a data-home>${t('homeCrumb')}</a> / ${crumb}`;
    $('#browseSearch').value = '';
    $('#browseGrid').innerHTML = list.length
      ? list.map((p, i) => `<div class="reveal d${(i % 4) + 1}">${productCard(p)}</div>`).join('')
      : `<div class="empty-results" style="grid-column:1/-1"><div class="display">${t('noResultsTitle')}</div><p>${t('noResultsText')}</p></div>`;
    showView('browseView'); observeReveal();
  }
  function browseCategory(id) { const name = catName(id); goBrowse(PRODUCTS.filter(p => p.cat === id), name, name); }
  function doSearch(q) {
    q = q.trim().toLowerCase();
    const list = !q ? PRODUCTS : PRODUCTS.filter(p =>
      productName(p).toLowerCase().includes(q) || productSub(p).toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.en.toLowerCase().includes(q) ||
      catName(p.cat).toLowerCase().includes(q) || productDesc(p).toLowerCase().includes(q) || (p.desc || '').toLowerCase().includes(q));
    goBrowse(list, q ? t('searchResults', { q }) : t('browseTitle'), q ? t('searchResults', { q }) : t('browseTitle'));
  }

  /* ---------- 购物车 ---------- */
  function renderCart() {
    const items = Store.cartItems();
    const body = $('#cartBody'), foot = $('#cartFoot');
    $('#cartCountLabel').textContent = t('cartCount', { count: Store.cartCount() });
    if (!items.length) {
      body.innerHTML = `<div class="cart-empty">${svg('bag')}<h4>${t('cartEmptyTitle')}</h4><p>${t('cartEmptyText')}</p></div>`;
      foot.innerHTML = `<button class="btn btn-ghost btn-block" data-close-cart>${t('continueShopping')}</button>`;
      return;
    }
    body.innerHTML = items.map(p => `
      <div class="cart-line">
        ${imgTag(p.img, p._lock, 200, 240)}
        <div class="cl-info">
          <div class="cl-top">
            <div><div class="cl-name">${productName(p)}</div><div class="cl-cat">${catName(p.cat)}</div></div>
            <button class="cl-remove" data-remove="${p.id}" aria-label="${t('remove')}">${svg('trash')}</button>
          </div>
          <div class="cl-bottom">
            <div class="qty">
              <button data-qty="${p.id}" data-delta="-1">${svg('minus')}</button>
              <span>${p.qty}</span>
              <button data-qty="${p.id}" data-delta="1">${svg('plus')}</button>
            </div>
            <div class="cl-price">${fmt(p.price * p.qty)}</div>
          </div>
        </div>
      </div>`).join('');
    const total = Store.cartTotal(), ship = shippingFor(total), payable = total + ship;
    const u = Store.currentUser();
    const coin = stableCoin();
    const payLabel = bridge() ? (u ? t('stableCheckout') : t('stableConnectCheckout')) : t('stablePreviewCheckout');
    const receiverLabel = isRealAddress(coin.receiver) ? shortAddr(coin.receiver) : t('stableReceiverPending');
    const stableOptions = STABLECOINS.map(c => `<button class="stable-option ${c.id === coin.id ? 'active' : ''}" data-stable="${c.id}" aria-pressed="${c.id === coin.id}"><span>${c.id}</span><small>${c.decimals === 18 ? '18d' : '6d'}</small></button>`).join('');
    foot.innerHTML = `
      <div class="cart-summary"><span>${t('subtotal')}</span><span>¥${fmt(total)}</span></div>
      <div class="cart-summary"><span>${t('shipping')}</span><span>${ship === 0 ? t('freeShipping') : '¥' + ship}</span></div>
      ${total >= FREE_SHIP_AT ? `<div class="free-ship">${svg('check')} ${t('freeShippingReached')}</div>` : `<div class="cart-summary muted" style="font-size:12px">${t('needMoreFreeShipping', { amount: fmt(FREE_SHIP_AT - total) })}</div>`}
      <div class="cart-total"><span class="lbl">${t('total')}</span><span class="val">${fmt(payable)}</span></div>
      <div class="cart-reward-row">${svg('spark')} ${t('checkoutReward')} <b>${fmt(+RW.estTokens(total).toFixed(2))} ${RW.symbol()}</b> <span class="muted">${t('checkoutRewardMeta', { value: fmt(RW.estValue(total)), rate: Math.round(RW.rate() * 100) })}</span></div>
      <div class="stable-pay">
        <div class="stable-pay-head">
          <span>${svg('wallet')} <b>${t('stablePayTitle')}</b></span>
          <small>${t('stablePoweredBy')}</small>
        </div>
        <p>${t('stablePayText')}</p>
        <div class="stable-options">${stableOptions}</div>
        <div class="stable-meta">
          <div class="stable-row"><span>${t('stableNetwork')}</span><b>${coin.chain} · ${EXSAT_CHAIN.chainIdDec}</b></div>
          <div class="stable-row"><span>${t('stableAsset')}</span><b>${coin.id}</b></div>
          <div class="stable-row"><span>${t('stableAmount')}</span><b>≈${stableAmount(payable)} ${coin.id}</b></div>
          <div class="stable-row"><span>${t('stableReceiver')}</span><b>${receiverLabel}</b></div>
        </div>
      </div>
      <button class="btn btn-primary btn-block btn-lg" data-checkout>${svg('wallet')} ${payLabel}</button>`;
  }
  const openCart = () => { renderCart(); $('#cartDrawer').classList.add('open'); $('#overlay').classList.add('open'); document.body.style.overflow = 'hidden'; updateMobileNav('cart'); };
  const closeCart = () => { $('#cartDrawer').classList.remove('open'); $('#overlay').classList.remove('open'); document.body.style.overflow = ''; updateMobileNav($('.view.active')?.id || 'homeView'); };

  /* ---------- 商品详情 ---------- */
  let pdQty = 1, pdId = null;
  function openProduct(id) {
    const p = PRODUCTS.find(x => x.id === id); if (!p) return;
    pdId = id; pdQty = 1;
    const disc = p.orig ? `<span class="price-orig">${fmt(p.orig)}</span><span class="discount">${t('saveAmount', { amount: fmt(p.orig - p.price) })}</span>` : '';
    const gallery = [p._lock, p._lock + 1000, p._lock + 2000];
    $('#pdContent').innerHTML = `
      <button class="modal-close" data-close-modal>${svg('x')}</button>
      <div class="pd-gallery">
        <div class="pd-main" id="pdMain">${imgTag(p.img, gallery[0], 800, 1000)}</div>
        <div class="pd-thumbs">${gallery.map((g, i) => `<button class="${i === 0 ? 'active' : ''}" data-thumb="${g}" data-kw="${p.img}">${imgTag(p.img, g, 160, 190)}</button>`).join('')}</div>
      </div>
      <div class="pd-info">
        <div class="card-cat">${catName(p.cat)}</div>
        <h2>${productName(p)}</h2>
        <div class="en">${productSub(p)}</div>
        <div class="pd-rating"><span class="stars">${stars(p.rating)}</span> ${t('itemRating', { rating: p.rating, sold: fmt(p.sold), tags: (p.tags || []).map(tagLabel).join(' / ') || t('authenticProduct') })}</div>
        <div class="pd-price"><span class="price">${fmt(p.price)}</span>${disc}</div>
        <div class="pd-reward">${svg('spark')} ${t('productReward')} <b>≈${fmt(+RW.estTokens(p.price).toFixed(2))} ${RW.symbol()}</b> ${t('productRewardMeta', { rate: Math.round(RW.rate() * 100) })}</div>
        <p class="pd-desc">${productDesc(p)}</p>
        <ul class="pd-highlights">${productHighlights(p).map(h => `<li>${svg('check')} ${h}</li>`).join('')}</ul>
        <div class="pd-buy">
          <div class="qty"><button data-pdqty="-1">${svg('minus')}</button><span id="pdQ">1</span><button data-pdqty="1">${svg('plus')}</button></div>
          <button class="btn btn-primary btn-lg" style="flex:1" data-pdadd>${svg('bag')} ${t('addToCart')}</button>
          <button class="icon-btn wish ${Store.inWish(p.id) ? 'active' : ''}" data-wish="${p.id}" style="position:static;opacity:1;transform:none;background:var(--surface-2);width:52px;height:52px">${svg('heart')}</button>
        </div>
        <div class="pd-specs">
          <h4>${t('productSpecs')}</h4>
          ${Object.entries(productSpecs(p)).map(([k, v]) => `<div class="spec-row"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}
        </div>
      </div>`;
    $('#pdModal').classList.add('open'); document.body.style.overflow = 'hidden';
  }
  const closeModal = (sel) => { $(sel).classList.remove('open'); if (!$('.modal.open') && !$('.drawer.open')) document.body.style.overflow = ''; };

  /* ---------- 钱包身份 ---------- */
  async function connectWallet(silent) {
    const b = bridge();
    if (!b) { if (!silent) toast(t('connectInHost'), 'error'); return false; }
    try {
      const pk = await b.nostr.getPublicKey();
      const npub = (typeof pk === 'string') ? pk : (pk && (pk.npub || pk.pubkey || pk.publicKey)) || '';
      if (!npub) throw new Error('未取得公钥');
      Store.setIdentity(npub);
      if (!silent) toast(t('walletConnected'), 'success');
      return true;
    } catch (e) { if (!silent) toast(t('connectFailed', { message: e.message || e }), 'error'); return false; }
  }
  function updateUserUI() {
    const u = Store.currentUser(), slot = $('#userSlot');
    if (u) {
      const initial = (u.name || u.npub || 'A').charAt(0).toUpperCase();
      slot.innerHTML = `
        <div class="dropdown" id="userDrop">
          <button class="user-chip"><span class="avatar">${initial}</span><span class="uname">${u.name}</span></button>
          <div class="dropdown-menu">
            <div class="dropdown-head"><div class="n">${t('walletConnected')}</div><div class="e">${u.npub}</div></div>
            <a data-token>${svg('spark')} ${t('myToken')} <span class="muted" style="margin-left:auto">${fmt(RW.holdings(userKey()).balance)} ${RW.symbol()}</span></a>
            <a data-orders>${svg('box')} ${t('myOrders')}</a>
            <a data-wishlist>${svg('heart')} ${t('myWishlist')} <span class="muted" style="margin-left:auto">${Store.wishCount()}</span></a>
            <button data-copynpub>${svg('copy')} ${t('copyPubkey')}</button>
          </div>
        </div>`;
      $('#userDrop > .user-chip').onclick = (e) => { e.stopPropagation(); $('#userDrop').classList.toggle('open'); };
    } else if (bridge()) {
      slot.innerHTML = `<button class="connect-btn" data-connect>${svg('wallet')} ${t('connectWallet')}</button>`;
    } else {
      slot.innerHTML = `<span class="preview-pill" title="${t('connectInHost')}">${t('previewMode')}</span>`;
    }
  }

  /* ---------- 结算 + 自动返币 ---------- */
  function finalizeOrder(order, paidMsg) {
    const r = RW.reward(order.total, order.id, userKey());   // 按 30% 价值发放 RWA 代币
    renderCart(); updateCartBadge(); closeCart();
    if ($('#tokenView') && $('#tokenView').classList.contains('active')) renderToken();
    if ($('#profileView') && $('#profileView').classList.contains('active')) renderProfile(order.id);
    if ($('#userDrop')) updateUserUI();
    toast(paidMsg, 'success');
    setTimeout(() => toast(`🎁 ${t('rewardIssued', { tokens: fmt(r.tokens), symbol: r.symbol, value: fmt(r.value) })}`, 'success'), 850);
  }
  async function resolveEvmAddress(b) {
    try { return await b.evm.getAddress(); } catch { return ''; }
  }
  async function ensureExsatChain(b, coin) {
    try {
      const current = normalizeChainId(await b.evm.getChainId());
      if (current && current !== normalizeChainId(coin.chainId) && b.evm.switchChain) await b.evm.switchChain(coin.chainId);
    } catch { /* Host wallets may switch implicitly when the payment tx is submitted. */ }
  }
  async function checkout() {
    if (!Store.cartItems().length) return;
    const total = Store.cartTotal();
    const payable = total + shippingFor(total);
    const coin = stableCoin();
    const b = bridge();
    if (!b) {
      const payment = stablePaymentRecord(coin, payable, 'preview');
      const o = Store.placeOrder({ total: payable, status: 'preview', payment });
      if (o) finalizeOrder(o, t('stablePaymentReady', { amount: payment.amount, asset: coin.id }));
      return;
    }
    if (!Store.currentUser()) { if (!(await connectWallet())) return; }
    const payer = await resolveEvmAddress(b);
    await ensureExsatChain(b, coin);
    const tx = stableTxEnvelope(coin, payable);
    if (!tx) {
      const payment = stablePaymentRecord(coin, payable, 'awaitingEnvelope', payer);
      const o = Store.placeOrder({ total: payable, status: 'preview', payment });
      if (o) finalizeOrder(o, t('stableEnvelopePending'));
      return;
    }
    try {
      toast(t('checkoutWallet'));
      const result = await b.pay(tx);
      const txHash = typeof result === 'string' ? result : (result && (result.hash || result.txHash || result.transactionHash)) || '';
      const payment = stablePaymentRecord(coin, payable, 'paid', payer, txHash);
      const o = Store.placeOrder({ total: payable, status: 'paid', payment });
      if (o) finalizeOrder(o, t('paymentSuccess'));
    } catch (e) {
      const payment = stablePaymentRecord(coin, payable, 'pending', payer);
      const o = Store.placeOrder({ total: payable, status: 'preview', payment });
      if (o) finalizeOrder(o, t('stablePaymentPending'));
    }
  }

  /* ---------- 代币仪表盘 + 价格曲线 ---------- */
  function renderToken() {
    const h = RW.holdings(userKey()), hist = RW.history(), rewards = RW.rewards(userKey());
    const dayChg = RW.change('day'), allChg = RW.change('all');
    const up = (x) => x >= 0, pct = (x) => (x >= 0 ? '+' : '') + (x * 100).toFixed(2) + '%';
    $('#tokenBody').innerHTML = `
      <div class="tk-grid">
        <div class="tk-price-card">
          <div class="tk-sym">${t('tokenPair', { symbol: RW.symbol() })}</div>
          <div class="tk-price">¥${hist[hist.length - 1].price.toFixed(4)}</div>
          <div class="tk-chg">
            <span class="${up(dayChg) ? 'up' : 'down'}">${pct(dayChg)} ${t('day')}</span>
            <span class="${up(allChg) ? 'up' : 'down'}">${pct(allChg)} ${t('cumulative')}</span>
          </div>
          <canvas id="tkChart" class="tk-chart"></canvas>
          <div class="tk-axis"><span>${new Date(hist[0].t).toLocaleDateString('zh-CN')}</span><span>${t('recentDays', { count: hist.length })}</span><span>${t('today')}</span></div>
        </div>
        <div class="tk-side">
          <div class="tk-hold">
            <div class="overline">${t('myHolding')}</div>
            <div class="tk-h-big">${fmt(h.balance)} <small>${RW.symbol()}</small></div>
            <div class="tk-h-row"><span>${t('currentValue')}</span><b>¥${fmt(h.value)}</b></div>
            <div class="tk-h-row"><span>${t('rewardCost')}</span><span class="muted">¥${fmt(h.cost)}</span></div>
            <div class="tk-h-row"><span>${t('floatingPnl')}</span><b class="${up(h.pnl) ? 'up' : 'down'}">${up(h.pnl) ? '+' : ''}¥${fmt(h.pnl)} · ${pct(h.pnlPct)}</b></div>
          </div>
          <div class="tk-how">
            <div class="overline">${t('rewardMechanism')}</div>
            <p>${t('rewardMechanismText', { rate: Math.round(RW.rate() * 100), symbol: RW.symbol() })}</p>
          </div>
        </div>
      </div>
      <div class="tk-rewards">
        <div class="overline">${t('rewardRecords')}</div>
        ${rewards.length ? rewards.map(r => `
          <div class="tk-rw">
            <div><div class="r-id">${t('order')} ${r.orderId}</div><div class="muted r-at">${new Date(r.at).toLocaleString('zh-CN')}</div></div>
            <div class="r-tok">+${fmt(r.tokens)} ${RW.symbol()}<div class="muted">@¥${r.price.toFixed(4)} · ¥${fmt(r.value)}</div></div>
          </div>`).join('') : `<p class="muted" style="padding:18px 0">${t('noRewards')}</p>`}
      </div>`;
    requestAnimationFrame(() => drawChart($('#tkChart'), hist));
  }
  function drawChart(cv, hist) {
    if (!cv || !cv.parentElement) return;
    const dpr = window.devicePixelRatio || 1;
    const w = cv.parentElement.clientWidth - 0, hgt = 220;
    cv.width = w * dpr; cv.height = hgt * dpr; cv.style.width = w + 'px'; cv.style.height = hgt + 'px';
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, hgt);
    const prices = hist.map(p => p.price), min = Math.min(...prices), max = Math.max(...prices);
    const padT = 14, padB = 10, padR = 54, padL = 4;
    const X = (i) => padL + (i / (hist.length - 1)) * (w - padL - padR);
    const Y = (v) => padT + (1 - (v - min) / ((max - min) || 1)) * (hgt - padT - padB);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.fillStyle = '#817d75'; ctx.font = '11px Inter, sans-serif'; ctx.textBaseline = 'middle';
    [0, 0.5, 1].forEach(f => { const v = min + f * (max - min), y = Y(v); ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke(); ctx.fillText('¥' + v.toFixed(3), w - padR + 8, y); });
    const grad = ctx.createLinearGradient(0, padT, 0, hgt - padB);
    grad.addColorStop(0, 'rgba(255,153,0,0.34)'); grad.addColorStop(1, 'rgba(255,153,0,0)');
    ctx.beginPath(); ctx.moveTo(X(0), Y(prices[0])); prices.forEach((v, i) => ctx.lineTo(X(i), Y(v)));
    ctx.lineTo(X(prices.length - 1), hgt - padB); ctx.lineTo(X(0), hgt - padB); ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
    ctx.beginPath(); ctx.moveTo(X(0), Y(prices[0])); prices.forEach((v, i) => ctx.lineTo(X(i), Y(v)));
    ctx.strokeStyle = '#ff9900'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
    const lx = X(prices.length - 1), ly = Y(prices[prices.length - 1]);
    ctx.beginPath(); ctx.arc(lx, ly, 8, 0, 7); ctx.fillStyle = 'rgba(255,153,0,0.25)'; ctx.fill();
    ctx.beginPath(); ctx.arc(lx, ly, 3.5, 0, 7); ctx.fillStyle = '#ff9900'; ctx.fill();
  }

  /* ---------- 我的 / 物流追踪 ---------- */
  const dateFmt = (t) => new Date(t).toLocaleString(localeCode(), { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  const paymentStatusText = (payment) => {
    if (!payment) return '';
    if (payment.status === 'paid') return t('paymentPaidStatus');
    if (payment.status === 'awaitingEnvelope') return t('paymentEnvelopeStatus');
    return t('paymentPreviewStatus');
  };
  const demoOrder = () => ({
    id: 'AURA-DEMO',
    items: [{ ...PRODUCTS[5], qty: 1 }],
    total: PRODUCTS[5].price,
    at: Date.now() - 42 * 3600000,
    user: userKey(),
    status: 'demo',
    payment: stablePaymentRecord(STABLECOINS[0], PRODUCTS[5].price, 'preview'),
  });
  function shipmentFor(order) {
    const cities = ['上海', '杭州', '深圳', '广州', '成都', '北京'];
    const digits = String(order.id || '').replace(/\D/g, '');
    const seed = +(digits.slice(-4) || '2606');
    const from = cities[seed % cities.length];
    let to = ['香港', '深圳', '上海', '北京'][seed % 4];
    if (to === from) to = '香港';
    const base = order.at || Date.now();
    const offsets = [0, 3, 8, 14, 28, 52, 62, 74];
    const labels = L && L.states ? L.states() : [];
    const steps = labels.map(([title, desc], i) => [
      title,
      String(desc).replace('{from}', from).replace('{to}', to),
      offsets[i],
    ]);
    const elapsedH = (Date.now() - base) / 3600000;
    let current = steps.findIndex((s) => elapsedH < s[2]);
    if (current === -1) current = steps.length - 1;
    else current = Math.max(0, current - 1);
    const timeline = steps.map(([title, desc, offset], i) => ({
      title,
      desc,
      time: base + offset * 3600000,
      state: i < current ? 'done' : i === current ? 'current' : 'todo',
    }));
    return {
      carrier: t('trustShipTitle'),
      no: `SF${(seed + 860000000000).toString().slice(0, 12)}`,
      from,
      to,
      eta: base + 76 * 3600000,
      current: timeline[current],
      timeline,
    };
  }
  function renderProfile(selectedId) {
    const body = $('#profileBody');
    if (!body) return;
    const user = Store.currentUser();
    const orders = Store.myOrders();
    const activeOrder = orders.find((o) => o.id === selectedId) || orders[0] || demoOrder();
    const isDemo = !orders.length;
    const ship = shipmentFor(activeOrder);
    const h = RW.holdings(userKey());
    const first = activeOrder.items && activeOrder.items[0];
    const payment = activeOrder.payment;
    const initial = user ? (user.name || user.npub || 'A').charAt(0).toUpperCase() : (isZh() ? '游' : 'A');
    const orderOptions = orders.length ? orders : [activeOrder];
    body.innerHTML = `
      <div class="mine-grid">
        <aside class="mine-card mine-hero">
          <div class="mine-user">
            <div class="mine-avatar">${initial}</div>
            <div>
              <div class="mine-name">${user ? user.name : t('previewUser')}</div>
              <div class="mine-id">${user ? user.npub : t('noWalletText')}</div>
            </div>
          </div>
          <div class="mine-meta">
            <div class="mine-meta-row"><span>${t('accountStatus')}</span><b>${user ? t('accountConnected') : t('accountPreview')}</b></div>
            <div class="mine-meta-row"><span>${t('rwaHolding')}</span><b>${fmt(h.balance)} ${RW.symbol()}</b></div>
            <div class="mine-meta-row"><span>${t('holdingValue')}</span><b>¥${fmt(h.value)}</b></div>
          </div>
          <div class="mine-actions">
            ${user ? `<button class="btn btn-ghost" data-copynpub>${svg('copy')} ${t('copyPubkey')}</button>` : `<button class="btn btn-primary" data-connect>${svg('wallet')} ${t('connectWallet')}</button>`}
            <button class="btn btn-ghost" data-token>${svg('spark')} ${t('myToken')}</button>
          </div>
          <div class="mine-stats">
            <div class="mine-stat"><div class="n">${orders.length}</div><div class="l">${t('orders')}</div></div>
            <div class="mine-stat"><div class="n">${Store.wishCount()}</div><div class="l">${t('favorites')}</div></div>
            <div class="mine-stat"><div class="n">${Math.round(RW.rate() * 100)}%</div><div class="l">${t('rewardRate')}</div></div>
          </div>
        </aside>
        <section class="mine-card">
          <div class="mine-panel-title">
            <h2>${t('orderLogistics')}</h2>
            <span>${isDemo ? t('demoOrder') : t('chooseOrder')}</span>
          </div>
          ${isDemo ? `<div class="empty-profile">${t('noRealOrders')}</div>` : ''}
          <div class="order-list">
            ${orderOptions.slice(0, 4).map((o) => {
              const item = o.items && o.items[0];
              return `<button class="order-pill ${o.id === activeOrder.id ? 'active' : ''}" data-track-order="${o.id}">
                <span><span class="id">${t('order')} ${o.id}</span><span class="desc">${item ? productName(item) : 'AURA'} · ${dateFmt(o.at)}</span></span>
                <span class="money">¥${fmt(o.total || 0)}</span>
              </button>`;
            }).join('')}
          </div>
        </section>
      </div>
      <section class="mine-card tracking-card" style="margin-top:18px">
        <div class="tracking-head">
          <span class="tracking-status">${svg('truck')} ${ship.current.title}</span>
          <h2>${t('logisticsTracking')}</h2>
          <p class="tracking-desc">${t('logisticsDesc', { name: first ? productName(first) : 'AURA', carrier: ship.carrier })}</p>
        </div>
        <div class="tracking-metrics">
          <div class="tracking-metric"><div class="k">${t('carrier')}</div><div class="v">${ship.carrier}</div></div>
          <div class="tracking-metric"><div class="k">${t('waybill')}</div><div class="v">${ship.no}</div></div>
          <div class="tracking-metric"><div class="k">${t('eta')}</div><div class="v">${dateFmt(ship.eta)}</div></div>
        </div>
        <div class="tracking-route">
          <div class="route-node"><div class="city">${ship.from}</div><div class="site">${t('warehouse')}</div></div>
          <div class="route-line" aria-hidden="true"></div>
          <div class="route-node"><div class="city">${ship.to}</div><div class="site">${t('destinationCity')}</div></div>
        </div>
        <div class="tracking-body">
          <div class="timeline">
            ${ship.timeline.map((s) => `<div class="track-step ${s.state}">
              <span class="track-dot">${s.state === 'todo' ? '' : svg(s.state === 'current' ? 'clock' : 'check')}</span>
              <span>
                <span class="track-title">${s.title}</span>
                <span class="track-desc">${s.desc}</span>
                <span class="track-time">${s.state === 'todo' ? t('expected') : ''}${dateFmt(s.time)}</span>
              </span>
            </div>`).join('')}
          </div>
          <aside class="shipment-side">
            <div class="shipment-box">
              <h3>${t('packageGoods')}</h3>
              <div class="package-list">
                ${(activeOrder.items || []).slice(0, 3).map((p) => `<div class="package-line">
                  ${imgTag(p.img, p._lock, 100, 120)}
                  <span><span class="p">${productName(p)}</span><span class="q">x${p.qty || 1} · ${catName(p.cat)}</span></span>
                  <b>¥${fmt((p.price || 0) * (p.qty || 1))}</b>
                </div>`).join('')}
              </div>
            </div>
            <div class="shipment-box">
              <h3>${t('fulfillmentInfo')}</h3>
              <div class="shipment-row"><span>${t('orderAmount')}</span><b>¥${fmt(activeOrder.total || 0)}</b></div>
              <div class="shipment-row"><span>${t('orderStatus')}</span><b>${activeOrder.status === 'paid' ? t('paid') : activeOrder.status === 'demo' ? t('demo') : t('previewOrder')}</b></div>
              ${payment ? `
                <div class="shipment-row"><span>${t('paymentAsset')}</span><b>${payment.amount || stableAmount(activeOrder.total || 0)} ${payment.asset || 'USDT'}</b></div>
                <div class="shipment-row"><span>${t('paymentChain')}</span><b>${payment.chain || EXSAT_CHAIN.name}</b></div>
                <div class="shipment-row"><span>${t('paymentStatus')}</span><b>${paymentStatusText(payment)}</b></div>
                <div class="shipment-row"><span>${t('paymentWallet')}</span><b>${payment.payer ? shortAddr(payment.payer) : t('stableReceiverPending')}</b></div>
              ` : ''}
              <div class="shipment-row"><span>${t('aftersale')}</span><b>${t('aftersaleValue')}</b></div>
              <div class="shipment-row"><span>${t('abnormal')}</span><b>${t('abnormalValue')}</b></div>
            </div>
          </aside>
        </div>
      </section>`;
  }

  /* ---------- 吐司 / 角标 ---------- */
  function toast(msg, type = '') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `${svg(type === 'error' ? 'x' : type === 'success' ? 'check' : 'spark')} <span>${msg}</span>`;
    $('#toasts').appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 450); }, 2800);
  }
  const bumpCart = () => { const b = $('#cartBadge'); b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 450); };
  function updateCartBadge() {
    const n = Store.cartCount(), b = $('#cartBadge'), mb = $('#mobileCartBadge');
    b.textContent = n; b.classList.toggle('show', n > 0);
    if (mb) { mb.textContent = n; mb.classList.toggle('show', n > 0); }
  }
  const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  function copyText(t) { try { navigator.clipboard.writeText(t); } catch { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch {} ta.remove(); } }

  /* ---------- 滚动揭示 ---------- */
  let io;
  function observeReveal() {
    if (!io) io = new IntersectionObserver((es) => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal:not(.in)').forEach(el => io.observe(el));
  }

  /* ---------- 事件委托 ---------- */
  function wireGlobal() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-add],[data-wish],[data-open],[data-cat],[data-filter],[data-remove],[data-qty],[data-stable],[data-checkout],[data-close-cart],[data-close-modal],[data-connect],[data-home],[data-thumb],[data-pdqty],[data-pdadd],[data-copynpub],[data-orders],[data-wishlist],[data-viewall],[data-token],[data-open-cart],[data-profile],[data-track-order]');
      if (!target) return;
      if (target.dataset.open != null && !e.target.closest('[data-add],[data-wish]')) return openProduct(+target.dataset.open);
      if (target.dataset.add != null) { e.stopPropagation(); const p = PRODUCTS.find(x => x.id === +target.dataset.add); Store.addToCart(+target.dataset.add); bumpCart(); toast(t('addedCart', { name: productName(p) }), 'success'); return; }
      if (target.dataset.wish != null) { e.stopPropagation(); const on = Store.toggleWish(+target.dataset.wish); $$(`[data-wish="${target.dataset.wish}"]`).forEach(b => b.classList.toggle('active', on)); toast(on ? t('wished') : t('unwished')); return; }
      if (target.dataset.cat != null) return browseCategory(target.dataset.cat);
      if (target.dataset.filter != null) { bestFilter = target.dataset.filter; renderFilterBar(); renderBest(); return; }
      if (target.dataset.remove != null) { Store.removeFromCart(+target.dataset.remove); renderCart(); return; }
      if (target.dataset.qty != null) { const p = Store.cartItems().find(x => x.id === +target.dataset.qty); Store.setQty(+target.dataset.qty, (p ? p.qty : 0) + (+target.dataset.delta)); renderCart(); return; }
      if (target.dataset.stable != null) { setStableAsset(target.dataset.stable); renderCart(); return; }
      if (target.dataset.checkout != null) return checkout();
      if (target.hasAttribute('data-close-cart')) return closeCart();
      if (target.hasAttribute('data-close-modal')) return closeModal('#pdModal');
      if (target.hasAttribute('data-connect')) { connectWallet(); return; }
      if (target.hasAttribute('data-home')) return showView('homeView');
      if (target.dataset.thumb != null) { $('#pdMain').innerHTML = imgTag(target.dataset.kw, +target.dataset.thumb, 800, 1000); $$('[data-thumb]').forEach(b => b.classList.toggle('active', b === target)); return; }
      if (target.dataset.pdqty != null) { pdQty = Math.max(1, pdQty + (+target.dataset.pdqty)); $('#pdQ').textContent = pdQty; return; }
      if (target.hasAttribute('data-pdadd')) { const p = PRODUCTS.find(x => x.id === pdId); Store.addToCart(pdId, pdQty); bumpCart(); closeModal('#pdModal'); toast(t('addedQty', { qty: pdQty, name: productName(p) }), 'success'); return; }
      if (target.hasAttribute('data-copynpub')) { const u = Store.currentUser(); if (u) { copyText(u.npub); toast(t('copied'), 'success'); } $('#userDrop')?.classList.remove('open'); return; }
      if (target.hasAttribute('data-orders')) { $('#userDrop')?.classList.remove('open'); showView('profileView'); renderProfile(); return; }
      if (target.hasAttribute('data-wishlist')) { $('#userDrop')?.classList.remove('open'); const ids = [...Store.wish()]; goBrowse(PRODUCTS.filter(p => ids.includes(p.id)), t('myWishlist'), t('myWishlist')); return; }
      if (target.hasAttribute('data-token')) { $('#userDrop')?.classList.remove('open'); showView('tokenView'); renderToken(); return; }
      if (target.hasAttribute('data-open-cart')) return openCart();
      if (target.hasAttribute('data-profile')) { $('#userDrop')?.classList.remove('open'); showView('profileView'); renderProfile(); return; }
      if (target.dataset.trackOrder != null) { renderProfile(target.dataset.trackOrder); return; }
      if (target.hasAttribute('data-viewall')) return doSearch('');
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('#userDrop')) $('#userDrop')?.classList.remove('open'); });

    $('#tokenBtn').onclick = () => { showView('tokenView'); renderToken(); };
    window.addEventListener('resize', () => { if ($('#tokenView')?.classList.contains('active')) { const cv = $('#tkChart'); if (cv) drawChart(cv, RW.history()); } });
    $('#cartBtn').onclick = openCart;
    $('#searchBtn').onclick = () => { doSearch(''); setTimeout(() => $('#browseSearch').focus(), 400); };
    $('#overlay').onclick = closeCart;
    $('#pdModal').addEventListener('click', (e) => { if (e.target.id === 'pdModal') closeModal('#pdModal'); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCart(); $$('.modal.open').forEach(m => m.classList.remove('open')); document.body.style.overflow = ''; } });

    let st;
    $('#browseSearch').oninput = (e) => { clearTimeout(st); const v = e.target.value; st = setTimeout(() => doSearch(v), 250); };
    $('#newsForm').onsubmit = (e) => { e.preventDefault(); const i = e.target.querySelector('input'); if (!validEmail(i.value)) return toast(t('invalidEmail'), 'error'); toast(t('subscribeSuccess'), 'success'); i.value = ''; };
    $('#heroShop').onclick = () => doSearch('');
  }

  /* ---------- 头部滚动 / Hero ---------- */
  function wireHeader() {
    const h = $('#header');
    const onScroll = () => h.classList.toggle('scrolled', window.scrollY > 30 || $('#browseView').classList.contains('active'));
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    new MutationObserver(onScroll).observe($('#browseView'), { attributes: true });
  }
  function loadHero() {
    const img = $('#heroImg'), real = new Image();
    real.onload = () => { img.src = real.src; img.classList.add('loaded'); };
    real.src = imgURL('luxury,fashion,editorial', 777, 1600, 1100);
  }

  /* ---------- 初始化 ---------- */
  function init() {
    renderCategories(); renderNewArrivals(); renderFilterBar(); renderBest();
    if (L) L.applyStatic();
    updateUserUI(); updateCartBadge();
    updateMobileNav('homeView');
    wireGlobal(); wireHeader(); loadHero(); observeReveal();

    window.addEventListener('aura:localechange', () => {
      renderCategories(); renderNewArrivals(); renderFilterBar(); renderBest();
      updateUserUI(); updateCartBadge();
      if ($('#browseView')?.classList.contains('active')) doSearch($('#browseSearch').value || '');
      if ($('#tokenView')?.classList.contains('active')) renderToken();
      if ($('#profileView')?.classList.contains('active')) renderProfile();
      if ($('#cartDrawer')?.classList.contains('open')) renderCart();
      if (L) L.applyStatic();
    });

    Store.on('identity', () => { updateUserUI(); renderCart(); updateCartBadge(); if ($('#profileView')?.classList.contains('active')) renderProfile(); });
    Store.on('cart', () => updateCartBadge());
    Store.on('wish', () => { if (Store.currentUser()) updateUserUI(); });
    RW.onChange(() => {
      if ($('#tokenView') && $('#tokenView').classList.contains('active')) renderToken();
      if ($('#profileView') && $('#profileView').classList.contains('active')) renderProfile();
    });

    // 在宿主内且尚未连接时，静默尝试获取身份（getPublicKey 通常无需审批）
    if (bridge() && !Store.currentUser()) connectWallet(true);
  }
  document.addEventListener('DOMContentLoaded', init);
})();
