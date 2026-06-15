/* ============================================================
   AURA · 商家后台 — 上架产品管理（纯前端演示，零依赖）
   - 内置商品（window.AURA_DATA.PRODUCTS）只读展示，标「内置」。
   - 后台上架商品存 localStorage 'aura_admin_products'（可增删改）。
   - 返币配置存 localStorage 'aura_rwa_config'。
   - 主站靠这两个 key 合并渲染；id 从 1000 起以避免与内置冲突。
   ⚠️ 鉴权 / 持久化均为演示级，正式上线需后端。
   ============================================================ */
(() => {
  'use strict';

  /* ---------- 常量 / key ---------- */
  const K_PRODUCTS = 'aura_admin_products';
  const K_CONFIG = 'aura_rwa_config';
  const K_AUTH = 'aura_admin_ok';
  const DEMO_PASS = 'aura2026';
  const DEFAULT_CONFIG = { rewardRate: 0.30, symbol: 'AURA' };
  const TAGS = ['热销', '新品', '限量', '经典'];
  const TAG_CLASS = { '热销': 'hot', '新品': 'new', '限量': 'ltd', '经典': 'classic' };

  // 8 个合法分类（与 schema 一致；不依赖 data.js 是否齐全）
  const CAT_NAMES = {
    fashion: '时尚服饰', tech: '数码电子', home: '家居生活', beauty: '美妆个护',
    gourmet: '臻味食选', accessory: '配饰珠宝', sport: '运动户外', drinks: '酒水醇饮',
  };
  const CAT_ORDER = ['fashion', 'tech', 'home', 'beauty', 'gourmet', 'accessory', 'sport', 'drinks'];

  /* ---------- 小工具 ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const fmt = (n) => Number(n || 0).toLocaleString('zh-CN');
  const catName = (id) => CAT_NAMES[id] || id || '—';

  const readJSON = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
  const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { console.error('[admin] 写入失败', k, e); return false; } };

  /* ---------- 数据访问（容错：data-extra.js 可能未加载） ---------- */
  const builtinProducts = () => (window.AURA_DATA && Array.isArray(window.AURA_DATA.PRODUCTS)) ? window.AURA_DATA.PRODUCTS : [];
  const adminProducts = () => { const a = readJSON(K_PRODUCTS, []); return Array.isArray(a) ? a : []; };
  const saveAdminProducts = (arr) => writeJSON(K_PRODUCTS, arr);

  const getConfig = () => {
    const c = readJSON(K_CONFIG, null) || {};
    let rate = Number(c.rewardRate);
    if (!isFinite(rate) || rate < 0) rate = DEFAULT_CONFIG.rewardRate;
    if (rate > 1) rate = 1;
    const symbol = (typeof c.symbol === 'string' && c.symbol.trim()) ? c.symbol.trim() : DEFAULT_CONFIG.symbol;
    return { rewardRate: rate, symbol };
  };
  const saveConfig = (cfg) => writeJSON(K_CONFIG, cfg);

  // 新增 id = max(内置 + admin 的 id, 999) + 1  ⇒ 从 1000 起
  const nextId = () => {
    const ids = [...builtinProducts(), ...adminProducts()]
      .map(p => Number(p && p.id)).filter(n => isFinite(n));
    return Math.max(999, ...ids) + 1;
  };

  /* ---------- 图片 helper（与主站 app.js 完全一致） ---------- */
  const imgURL = (kw, lock, w = 600, h = 750) => `https://loremflickr.com/${w}/${h}/${encodeURIComponent(kw || 'product')}?lock=${lock}`;
  const imgFb = (lock, w = 600, h = 750) => `https://picsum.photos/seed/aura${lock}/${w}/${h}`;
  // 全局兜底：<img onerror> 调用
  window.admImgErr = (el) => { if (el && !el._fb) { el._fb = 1; el.onerror = null; el.src = el.dataset.fb; } };
  const imgTag = (kw, lock, w, h, cls = '') =>
    `<img class="${cls}" alt="" loading="lazy" src="${esc(imgURL(kw, lock, w, h))}" data-fb="${esc(imgFb(lock, w, h))}" onerror="admImgErr(this)">`;

  /* ---------- 返币预览 ---------- */
  const rewardOf = (price, cfg) => Math.round(Number(price || 0) * cfg.rewardRate);
  const ratePct = (cfg) => {
    const p = cfg.rewardRate * 100;
    return (Math.round(p * 10) / 10).toString();
  };

  /* ---------- 吐司 ---------- */
  let toastTimer = null;
  const toast = (msg, warn = false) => {
    const el = $('#toast'); if (!el) return;
    el.className = 'adm-toast' + (warn ? ' warn' : '');
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${warn ? '<circle cx="12" cy="12" r="10"/><path d="M12 8v5M12 16h.01"/>' : '<path d="M20 6 9 17l-5-5"/>'}</svg><span>${esc(msg)}</span>`;
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  };

  /* ============================================================
     鉴权门（演示级）
     ============================================================ */
  const isAuthed = () => { try { return sessionStorage.getItem(K_AUTH) === '1'; } catch { return false; } };

  function showGate() {
    $('#gate').hidden = false;
    $('#console').hidden = true;
    const pass = $('#gatePass');
    if (pass) { pass.value = ''; setTimeout(() => pass.focus(), 60); }
  }
  function enterConsole() {
    $('#gate').hidden = true;
    $('#console').hidden = false;
    initConsole();
  }
  function logout() {
    try { sessionStorage.removeItem(K_AUTH); } catch {}
    showGate();
    toast('已退出登录');
  }

  function bindGate() {
    const form = $('#gateForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('#gatePass').value;
      const errEl = $('#gateErr');
      if (val === DEMO_PASS) {
        try { sessionStorage.setItem(K_AUTH, '1'); } catch {}
        errEl.textContent = '';
        enterConsole();
      } else {
        errEl.textContent = '口令不正确，请重试。（演示口令见说明）';
        const inp = $('#gatePass'); inp.classList.add('err'); inp.focus(); inp.select();
        setTimeout(() => inp.classList.remove('err'), 1200);
      }
    });
  }

  /* ============================================================
     控制台
     ============================================================ */
  let consoleReady = false;

  function initConsole() {
    if (!consoleReady) {
      buildCatSelects();
      bindRwaForm();
      bindListControls();
      bindModal();
      consoleReady = true;
    }
    loadConfigToForm();
    renderAll();
  }

  function buildCatSelects() {
    // 表单分类（无空选项，默认第一项；必填靠校验 + 占位提示）
    const formSel = $('#f_cat');
    formSel.innerHTML = `<option value="" disabled selected>请选择分类</option>` +
      CAT_ORDER.map(id => `<option value="${id}">${esc(catName(id))} · ${esc(id)}</option>`).join('');
    // 列表筛选分类
    const filterSel = $('#filterCat');
    filterSel.innerHTML = `<option value="all">全部分类</option>` +
      CAT_ORDER.map(id => `<option value="${id}">${esc(catName(id))}</option>`).join('');
  }

  /* ---------- 统计行 ---------- */
  function renderStats() {
    const cfg = getConfig();
    const total = builtinProducts().length + adminProducts().length;
    const catSet = new Set([...builtinProducts(), ...adminProducts()].map(p => p.cat).filter(Boolean));
    const rows = [
      { num: fmt(total), lbl: '商品总数', brand: false },
      { num: catSet.size || CAT_ORDER.length, lbl: '在用分类', brand: false },
      { num: ratePct(cfg) + '%', lbl: '当前返币率', brand: true },
      { num: esc(cfg.symbol), lbl: '代币符号', brand: true },
    ];
    $('#statsRow').innerHTML = rows.map(r =>
      `<div class="stat"><div class="num${r.brand ? ' brand' : ''}">${r.num}</div><div class="lbl">${r.lbl}</div></div>`
    ).join('');
  }

  /* ---------- 返币配置表单 ---------- */
  function loadConfigToForm() {
    const cfg = getConfig();
    $('#rwaRate').value = ratePct(cfg);
    $('#rwaSymbol').value = cfg.symbol;
  }
  function bindRwaForm() {
    $('#rwaForm').addEventListener('submit', (e) => {
      e.preventDefault();
      let pct = parseFloat($('#rwaRate').value);
      if (!isFinite(pct) || pct < 0) { toast('请输入有效的返币率（0–100）', true); $('#rwaRate').focus(); return; }
      if (pct > 100) pct = 100;
      const symbol = ($('#rwaSymbol').value || '').trim() || DEFAULT_CONFIG.symbol;
      const cfg = { rewardRate: Math.round((pct / 100) * 10000) / 10000, symbol };
      if (saveConfig(cfg)) {
        loadConfigToForm();
        renderStats();
        renderProducts(); // 返币预览随之刷新
        toast(`返币配置已保存 · 返 ${ratePct(cfg)}% ${symbol}`);
      } else {
        toast('保存失败（localStorage 不可用）', true);
      }
    });
  }

  /* ---------- 列表筛选 ---------- */
  function bindListControls() {
    $('#filterCat').addEventListener('change', renderProducts);
    $('#filterSrc').addEventListener('change', renderProducts);
    $('#addBtn').addEventListener('click', () => openModal(null));
  }

  /* ---------- 商品卡片 ---------- */
  function productCard(p, isBuiltin) {
    const cfg = getConfig();
    const tags = (Array.isArray(p.tags) ? p.tags : [])
      .map(t => `<span class="ptag ${TAG_CLASS[t] || ''}">${esc(t)}</span>`).join('');
    const orig = p.orig ? `<span class="o">${fmt(p.orig)}</span>` : '';
    const reward = rewardOf(p.price, cfg);
    const lock = isFinite(Number(p._lock)) ? Number(p._lock) : (100 + Number(p.id || 0));

    const footer = isBuiltin
      ? `<div class="badge-builtin">
           <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
           内置 · 只读
         </div>`
      : `<div class="prod-actions">
           <button type="button" class="mini edit" data-edit="${p.id}">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
             编辑
           </button>
           <button type="button" class="mini del" data-del="${p.id}">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
             删除
           </button>
         </div>`;

    return `
    <article class="prod ${isBuiltin ? 'builtin' : ''}">
      <div class="prod-media">${imgTag(p.img, lock, 172, 216)}</div>
      <div class="prod-body">
        <div class="prod-cat">${esc(catName(p.cat))}</div>
        <div class="prod-name" title="${esc(p.name)}">${esc(p.name)}</div>
        <div class="prod-en">${esc(p.en || '')}</div>
        <div class="prod-price"><span class="p">${fmt(p.price)}</span>${orig}</div>
        <div class="reward-chip">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5h3a1.5 1.5 0 0 1 0 3h-3v4M9.5 12.5h4"/></svg>
          返 <b>¥${fmt(reward)}</b> <span class="rate">· ${ratePct(cfg)}% ${esc(cfg.symbol)}</span>
        </div>
        ${tags ? `<div class="prod-tags">${tags}</div>` : ''}
        ${footer}
      </div>
    </article>`;
  }

  function renderProducts() {
    const fCat = $('#filterCat').value;
    const fSrc = $('#filterSrc').value;
    const grid = $('#prodGrid');
    const empty = $('#prodEmpty');

    // admin 在前（可操作），内置在后
    const adm = adminProducts().map(p => ({ p, builtin: false }));
    const bi = builtinProducts().map(p => ({ p, builtin: true }));
    let list = [...adm, ...bi];

    if (fSrc === 'admin') list = list.filter(x => !x.builtin);
    else if (fSrc === 'builtin') list = list.filter(x => x.builtin);
    if (fCat !== 'all') list = list.filter(x => x.p.cat === fCat);

    if (!list.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      empty.innerHTML = adminProducts().length || builtinProducts().length
        ? '当前筛选条件下没有商品。<br><b>换个分类或来源试试。</b>'
        : '还没有任何商品。<br><b>点击「+ 新增商品」开始上架。</b>';
      return;
    }
    empty.hidden = true;
    grid.innerHTML = list.map(x => productCard(x.p, x.builtin)).join('');

    // 绑定编辑 / 删除
    $$('[data-edit]', grid).forEach(btn =>
      btn.addEventListener('click', () => openModal(Number(btn.dataset.edit))));
    $$('[data-del]', grid).forEach(btn =>
      btn.addEventListener('click', () => deleteProduct(Number(btn.dataset.del))));
  }

  function renderAll() { renderStats(); renderProducts(); }

  /* ---------- 删除 ---------- */
  function deleteProduct(id) {
    const arr = adminProducts();
    const item = arr.find(p => Number(p.id) === id);
    if (!item) return;
    if (!window.confirm(`确定删除商品「${item.name || '未命名'}」？此操作不可撤销。`)) return;
    saveAdminProducts(arr.filter(p => Number(p.id) !== id));
    renderAll();
    toast('商品已删除');
  }

  /* ============================================================
     新增 / 编辑 弹窗
     ============================================================ */
  let editingId = null; // null = 新增

  function bindModal() {
    const mask = $('#modalMask');
    $('#modalClose').addEventListener('click', closeModal);
    $('#formCancel').addEventListener('click', closeModal);
    mask.addEventListener('click', (e) => { if (e.target === mask) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mask.classList.contains('show')) closeModal(); });

    // 图片实时预览
    $('#f_img').addEventListener('input', updateImgPreview);
    $('#prodForm').addEventListener('submit', onSaveProduct);
  }

  function previewLock() {
    return editingId != null ? (100 + editingId) : (100 + nextId());
  }
  function updateImgPreview() {
    const kw = ($('#f_img').value || '').trim();
    const lock = previewLock();
    const img = $('#f_imgPreview');
    $('#f_lockShow').textContent = lock;
    if (!kw) {
      img.removeAttribute('src');
      $('#f_imgUrl').textContent = '填写关键词后预览';
      return;
    }
    img._fb = 0;
    img.dataset.fb = imgFb(lock, 172, 216);
    img.onerror = () => window.admImgErr(img);
    img.src = imgURL(kw, lock, 172, 216);
    $('#f_imgUrl').textContent = `关键词：${kw}`;
  }

  function openModal(id) {
    editingId = (id == null) ? null : id;
    const form = $('#prodForm');
    form.reset();
    $$('.err', form).forEach(el => el.classList.remove('err'));

    if (editingId == null) {
      $('#modalTitle').textContent = '新增商品';
      $('#formSave').textContent = '上架商品';
      $('#f_id').value = '';
      $('#f_rating').placeholder = '默认 4.8';
      $('#f_sold').placeholder = '默认 0';
    } else {
      const p = adminProducts().find(x => Number(x.id) === editingId);
      if (!p) { toast('商品不存在', true); return; }
      $('#modalTitle').textContent = '编辑商品';
      $('#formSave').textContent = '保存修改';
      $('#f_id').value = p.id;
      $('#f_name').value = p.name || '';
      $('#f_en').value = p.en || '';
      $('#f_cat').value = p.cat || '';
      $('#f_price').value = p.price ?? '';
      $('#f_orig').value = p.orig ?? '';
      $('#f_rating').value = (p.rating ?? '') === '' ? '' : p.rating;
      $('#f_sold').value = (p.sold ?? '') === '' ? '' : p.sold;
      $('#f_img').value = p.img || '';
      $$('#f_tags input').forEach(cb => { cb.checked = Array.isArray(p.tags) && p.tags.includes(cb.value); });
      $('#f_desc').value = p.desc || '';
      $('#f_highlights').value = Array.isArray(p.highlights) ? p.highlights.join('\n') : '';
      $('#f_specs').value = p.specs && typeof p.specs === 'object'
        ? Object.entries(p.specs).map(([k, v]) => `${k}:${v}`).join('\n') : '';
    }
    updateImgPreview();
    $('#modalMask').classList.add('show');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#f_name').focus(), 80);
  }

  function closeModal() {
    $('#modalMask').classList.remove('show');
    document.body.style.overflow = '';
    editingId = null;
  }

  /* ---------- 解析 highlights / specs ---------- */
  const parseHighlights = (txt) =>
    String(txt || '').split('\n').map(s => s.trim()).filter(Boolean);

  const parseSpecs = (txt) => {
    const obj = {};
    String(txt || '').split('\n').forEach(line => {
      const s = line.trim(); if (!s) return;
      const m = s.match(/^([^:：]+)[:：](.*)$/);
      if (m) {
        const k = m[1].trim(), v = m[2].trim();
        if (k) obj[k] = v;
      }
    });
    return obj;
  };

  /* ---------- 保存（新增 / 编辑） ---------- */
  function onSaveProduct(e) {
    e.preventDefault();
    const form = $('#prodForm');
    $$('.err', form).forEach(el => el.classList.remove('err'));

    const name = ($('#f_name').value || '').trim();
    const cat = $('#f_cat').value;
    const priceRaw = ($('#f_price').value || '').trim();
    const price = Number(priceRaw);
    const img = ($('#f_img').value || '').trim();

    // 校验必填：name / cat / price（img 也是 schema 必填，一并校验）
    let firstErr = null;
    const flag = (sel) => { const el = $(sel); el.classList.add('err'); if (!firstErr) firstErr = el; };
    if (!name) flag('#f_name');
    if (!cat || !CAT_NAMES[cat]) flag('#f_cat');
    if (priceRaw === '' || !isFinite(price) || price < 0) flag('#f_price');
    if (!img) flag('#f_img');
    if (firstErr) { toast('请填写必填项（名称 / 分类 / 价格 / 主图关键词）', true); firstErr.focus(); return; }

    const origRaw = ($('#f_orig').value || '').trim();
    const orig = origRaw === '' ? null : Number(origRaw);
    const ratingRaw = ($('#f_rating').value || '').trim();
    const soldRaw = ($('#f_sold').value || '').trim();
    const tags = $$('#f_tags input:checked').map(cb => cb.value).filter(t => TAGS.includes(t));

    const isNew = editingId == null;
    const id = isNew ? nextId() : editingId;

    const product = {
      id: Number(id),
      cat,
      name,
      en: ($('#f_en').value || '').trim(),
      price: Math.round(price),
      rating: ratingRaw === '' ? 4.8 : Math.max(0, Math.min(5, Number(ratingRaw))),
      sold: soldRaw === '' ? 0 : Math.max(0, Math.round(Number(soldRaw) || 0)),
      img,
      tags,
      desc: ($('#f_desc').value || '').trim(),
      highlights: parseHighlights($('#f_highlights').value),
      specs: parseSpecs($('#f_specs').value),
      _lock: 100 + Number(id),
    };
    if (orig != null && isFinite(orig) && orig > 0) product.orig = Math.round(orig);

    const arr = adminProducts();
    if (isNew) {
      arr.push(product);
    } else {
      const idx = arr.findIndex(p => Number(p.id) === editingId);
      if (idx === -1) { toast('商品不存在，无法保存', true); return; }
      arr[idx] = product;
    }

    if (!saveAdminProducts(arr)) { toast('保存失败（localStorage 不可用）', true); return; }
    closeModal();
    renderAll();
    toast(isNew ? `已上架「${name}」` : `已保存「${name}」`);
  }

  /* ============================================================
     启动
     ============================================================ */
  function boot() {
    bindGate();
    $('#logoutBtn').addEventListener('click', logout);
    if (isAuthed()) enterConsole();
    else showGate();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
