/* ============================================================
   AURA · i18n
   UI language packs for the static mini-app. Product data remains
   source-of-truth in data.js; UI, categories, states, cart, token,
   profile, and logistics copy are localized here.
   ============================================================ */
(function () {
  const LOCALES = [
    ['zh-CN', '简体中文'],
    ['zh-TW', '繁體中文'],
    ['en', 'English'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['vi', 'Tiếng Việt'],
    ['fr', 'Français'],
    ['th', 'ไทย'],
  ];

  const zhCN = {
    langLabel: '语言',
    announce: '消费返 RWA · 默认返 30% 等值代币 · 钱包登录可追踪持仓',
    logoSub: '臻选生活',
    navHome: '首页',
    navBrowse: '选品',
    navToken: '代币',
    navProfile: '我的',
    navCart: '购物车',
    categories: {
      fashion: '时尚服饰',
      tech: '数码电子',
      home: '家居生活',
      beauty: '美妆个护',
      gourmet: '臻味食选',
      accessory: '配饰珠宝',
      sport: '运动户外',
      drinks: '酒水醇饮',
    },
    catsAll: '全部',
    heroOverline: 'AURA · 消费型 RWA 商城',
    heroTitle: '买好物，<em>返 RWA</em>',
    heroText: '下单即按实付金额返还代币，商品卡、购物车和代币页都会实时预估奖励。',
    shopNow: '立即选购',
    browseCats: '浏览分类',
    trustShipTitle: '顺丰包邮',
    trustShipText: '满 ¥299 全国包邮',
    trustReturnTitle: '7 天无理由',
    trustReturnText: '不满意随心退换',
    trustProofTitle: '链上正品',
    trustProofText: '钱包签名 · 可信存证',
    trustFastTitle: '极速发货',
    trustFastText: '下单 24h 内出仓',
    collectionsOverline: 'Collections',
    collectionsTitle: '臻选品类',
    collectionsText: '8 大品类，先看返币预估，再挑选适合自己的实物商品。',
    newOverline: 'New Arrivals',
    newTitle: '臻选上新',
    newText: '适合手机端快速决策的新品，价格、口碑和返币一眼可见。',
    bestOverline: 'Bestsellers',
    bestTitle: '热销精选',
    bestText: '高销量商品优先展示，适合直接加购或进入详情确认规格。',
    viewAll: '查看全部商品',
    storyOverline: 'Our Story',
    storyTitle: '每一件，都值得',
    storyP1: 'AURA 相信，真正的高级感不在于价格标签，而在于用心的甄选与恰到好处的细节。我们与全球匠人同行，从原料到工艺层层把关。',
    storyP2: '少即是多。我们宁可只上架一件经得起时间的好物，也不愿用喧嚣堆满你的购物车。',
    storyStat1: '臻选好物',
    storyStat2: '合作匠人工坊',
    storyStat3: '用户复购意愿',
    storyCta: '开始臻选之旅',
    newsletterOverline: 'Newsletter',
    newsletterTitle: '加入 AURA 会员',
    newsletterText: '订阅获取新品预告、专属礼遇与生活美学灵感。',
    newsletterPlaceholder: '请输入您的邮箱地址',
    subscribe: '订阅',
    browseTitle: '全部商品',
    searchPlaceholder: '搜索商品、品类或关键词…',
    tokenTitle: 'RWA 代币 · 价格曲线',
    profileTitle: '我的 AURA',
    profileSubtitle: '个人信息、RWA 持仓、订单与物流追踪集中管理。',
    homeCrumb: '首页',
    footerText: '为生活，臻选美好。运行于 EOS³ Chat 的臻选好物小程序，钱包一键登录，链上可信交易。',
    helpCenter: '帮助中心',
    shippingFees: '配送与运费',
    returnPolicy: '退换货政策',
    paymentMethods: '支付方式',
    faq: '常见问题',
    aboutAura: '关于 AURA',
    brandStory: '品牌故事',
    artisanPlan: '匠人计划',
    membership: '会员权益',
    joinUs: '加入我们',
    followUs: '关注我们',
    copyright: '© 2026 AURA 臻选生活 · 用心甄选每一件好物',
    close: '关闭',
    addToCart: '加入购物车',
    remove: '移除',
    addedCart: '已加入购物车 · {name}',
    addedQty: '已加入 {qty} 件 · {name}',
    wish: '收藏',
    wished: '已加入收藏',
    unwished: '已取消收藏',
    buyReward: '买即返 ≈{tokens} {symbol}',
    sold: '已售 {count}',
    noResultsTitle: '未找到相关商品',
    noResultsText: '换个关键词试试，或浏览全部臻选好物。',
    searchResults: '“{q}” 的搜索结果',
    cartCount: '{count} 件商品',
    cartEmptyTitle: '购物车还是空的',
    cartEmptyText: '挑选几件心仪好物，开启臻选生活。',
    continueShopping: '继续选购',
    subtotal: '商品小计',
    shipping: '运费',
    freeShipping: '免运费',
    freeShippingReached: '已享顺丰包邮',
    needMoreFreeShipping: '再买 ¥{amount} 可免运费',
    total: '合计',
    checkoutReward: '结算后预计获得',
    checkoutRewardMeta: '（≈¥{value} · 返{rate}%）',
    checkoutPreview: '预览下单（演示）',
    checkoutWallet: '钱包支付 · 去结算',
    checkoutConnect: '连接钱包并结算',
    orderSuccessPreview: '下单成功（预览）',
    paymentSuccess: '支付成功！',
    paymentFallback: '已记录订单（钱包支付待联调）',
    rewardIssued: '已发放 {tokens} {symbol} 代币（≈¥{value}）',
    productSpecs: '商品参数',
    productReward: '下单返',
    productRewardMeta: '消费型 RWA 代币（购物价值的 {rate}%）',
    productDescGeneric: '{name} 是 AURA 甄选的实物商品，支持质检发货、可信履约与 RWA 返币权益。',
    productHighlights: {
      qualityChecked: 'AURA 质检后发货',
      rwaReward: '下单享 RWA 返币',
      fastDispatch: '24 小时内履约出仓',
      afterSales: '签收后 7 天售后窗口',
    },
    specCategory: '品类',
    specFulfillment: '履约',
    specReward: 'RWA 返币',
    specAfterSales: '售后',
    saveAmount: '立省 ¥{amount}',
    itemRating: '{rating} 分 · 已售 {sold} 件 · {tags}',
    authenticProduct: '臻选好物',
    connectWallet: '连接钱包',
    walletConnected: '钱包已连接',
    connectInHost: '请在 EOS³ Chat 内打开以连接钱包',
    connectFailed: '连接失败：{message}',
    previewMode: '预览模式',
    copied: '公钥已复制',
    myToken: '我的代币',
    myOrders: '我的订单',
    myWishlist: '我的收藏',
    copyPubkey: '复制公钥',
    invalidEmail: '请输入有效邮箱',
    subscribeSuccess: '订阅成功，臻选上新抢先知',
    tokenPair: '{symbol} / CNY · 消费型 RWA 代币',
    day: '日',
    cumulative: '累计',
    myHolding: '我的持仓',
    currentValue: '当前价值',
    rewardCost: '返币成本',
    floatingPnl: '浮动盈亏',
    rewardMechanism: '返币机制',
    rewardMechanismText: '每笔消费按 {rate}% 价值返还 {symbol} 代币 —— 实物 + 代币双重收益。消费越旺，代币越有支撑。',
    rewardRecords: '返币记录',
    noRewards: '还没有返币记录。挑几件好物结算，代币会自动到账。',
    order: '订单',
    recentDays: '近 {count} 日',
    today: '今日',
    accountStatus: '账户状态',
    accountConnected: '钱包已连接',
    accountPreview: '预览模式',
    previewUser: '预览用户',
    noWalletText: '未连接钱包 · 在 EOS³ Chat 内打开可同步身份',
    rwaHolding: 'RWA 持仓',
    holdingValue: '持仓价值',
    orders: '订单',
    favorites: '收藏',
    rewardRate: '返币率',
    orderLogistics: '订单与物流',
    demoOrder: '演示单',
    chooseOrder: '选择订单查看轨迹',
    noRealOrders: '暂无真实订单。这里先展示一套完整物流追踪样例；完成下单后会自动生成你的包裹轨迹。',
    logisticsTracking: '物流追踪',
    logisticsDesc: '{name} 正在由 {carrier} 承运。系统会展示揽收、运输、到站、派送和签收节点。',
    carrier: '承运商',
    waybill: '运单号',
    eta: '预计送达',
    warehouse: 'AURA 履约仓',
    destinationCity: '收货城市',
    packageGoods: '包裹商品',
    fulfillmentInfo: '履约信息',
    orderAmount: '订单金额',
    orderStatus: '订单状态',
    paid: '已支付',
    demo: '演示中',
    previewOrder: '预览订单',
    aftersale: '售后窗口',
    aftersaleValue: '签收后 7 天',
    abnormal: '异常处理',
    abnormalValue: '超时自动提醒客服',
    trackingStates: [
      ['订单已确认', '订单已进入 AURA 履约系统，返币权益已锁定。'],
      ['仓库拣货', '商品已分配至就近仓，仓内正在复核规格与数量。'],
      ['完成质检打包', '包装、发票与链上正品凭证已完成绑定。'],
      ['顺丰揽收', '承运商已揽收，包裹开始进入运输网络。'],
      ['干线运输中', '包裹已离开 {from} 分拨中心，正发往目的城市。'],
      ['到达本地网点', '包裹已到达 {to} 配送网点，等待末端派送。'],
      ['派送中', '快递员正在派送，请保持联系方式畅通。'],
      ['已签收', '包裹已签收，售后与返币记录可在本页继续查看。'],
    ],
    expected: '预计 ',
  };

  const packs = {
    'zh-CN': zhCN,
    'zh-TW': {
      langLabel: '語言', announce: '消費返 RWA · 預設返 30% 等值代幣 · 錢包登入可追蹤持倉', logoSub: '臻選生活',
      navHome: '首頁', navBrowse: '選品', navToken: '代幣', navProfile: '我的', navCart: '購物車',
      categories: { fashion: '時尚服飾', tech: '數位電子', home: '家居生活', beauty: '美妝個護', gourmet: '臻味食選', accessory: '配飾珠寶', sport: '運動戶外', drinks: '酒水醇飲' },
      catsAll: '全部', heroOverline: 'AURA · 消費型 RWA 商城', heroTitle: '買好物，<em>返 RWA</em>', heroText: '下單即按實付金額返還代幣，商品卡、購物車和代幣頁都會即時預估獎勵。',
      shopNow: '立即選購', browseCats: '瀏覽分類', trustShipTitle: '順豐包郵', trustShipText: '滿 ¥299 全國包郵', trustReturnTitle: '7 天無理由', trustReturnText: '不滿意隨心退換', trustProofTitle: '鏈上正品', trustProofText: '錢包簽名 · 可信存證', trustFastTitle: '極速發貨', trustFastText: '下單 24h 內出倉',
      collectionsTitle: '臻選品類', collectionsText: '8 大品類，先看返幣預估，再挑選適合自己的實物商品。', newTitle: '臻選上新', newText: '適合手機端快速決策的新品，價格、口碑和返幣一眼可見。', bestTitle: '熱銷精選', bestText: '高銷量商品優先展示，適合直接加購或進入詳情確認規格。', viewAll: '查看全部商品',
      storyTitle: '每一件，都值得', storyP1: 'AURA 相信，真正的高級感不在於價格標籤，而在於用心甄選與恰到好處的細節。', storyP2: '少即是多。我們寧可只上架一件經得起時間的好物，也不願用喧囂堆滿你的購物車。', storyStat1: '臻選好物', storyStat2: '合作匠人工坊', storyStat3: '用戶復購意願', storyCta: '開始臻選之旅',
      newsletterTitle: '加入 AURA 會員', newsletterText: '訂閱獲取新品預告、專屬禮遇與生活美學靈感。', newsletterPlaceholder: '請輸入您的電郵地址', subscribe: '訂閱',
      browseTitle: '全部商品', searchPlaceholder: '搜尋商品、品類或關鍵字…', tokenTitle: 'RWA 代幣 · 價格曲線', profileTitle: '我的 AURA', profileSubtitle: '個人資訊、RWA 持倉、訂單與物流追蹤集中管理。', homeCrumb: '首頁',
      cartCount: '{count} 件商品', cartEmptyTitle: '購物車還是空的', cartEmptyText: '挑選幾件心儀好物，開啟臻選生活。', addToCart: '加入購物車', remove: '移除', subtotal: '商品小計', shipping: '運費', freeShipping: '免運費', freeShippingReached: '已享順豐包郵', total: '合計', checkoutPreview: '預覽下單（演示）', checkoutWallet: '錢包支付 · 去結算', checkoutConnect: '連接錢包並結算',
      productDescGeneric: '{name} 是 AURA 甄選的實物商品，支援質檢發貨、可信履約與 RWA 返幣權益。', productHighlights: { qualityChecked: 'AURA 質檢後發貨', rwaReward: '下單享 RWA 返幣', fastDispatch: '24 小時內履約出倉', afterSales: '簽收後 7 天售後窗口' }, specCategory: '品類', specFulfillment: '履約', specReward: 'RWA 返幣', specAfterSales: '售後', saveAmount: '立省 ¥{amount}',
      myToken: '我的代幣', myOrders: '我的訂單', myWishlist: '我的收藏', copyPubkey: '複製公鑰', connectWallet: '連接錢包', previewMode: '預覽模式',
      profileTitle: '我的 AURA', previewUser: '預覽用戶', noWalletText: '未連接錢包 · 在 EOS³ Chat 內打開可同步身份', accountStatus: '帳戶狀態', accountConnected: '錢包已連接', accountPreview: '預覽模式', rwaHolding: 'RWA 持倉', holdingValue: '持倉價值', orders: '訂單', favorites: '收藏', rewardRate: '返幣率', orderLogistics: '訂單與物流', demoOrder: '演示單', chooseOrder: '選擇訂單查看軌跡', logisticsTracking: '物流追蹤', carrier: '承運商', waybill: '運單號', eta: '預計送達', warehouse: 'AURA 履約倉', destinationCity: '收貨城市', packageGoods: '包裹商品', fulfillmentInfo: '履約資訊', orderAmount: '訂單金額', orderStatus: '訂單狀態', paid: '已支付', demo: '演示中', previewOrder: '預覽訂單', aftersale: '售後窗口', aftersaleValue: '簽收後 7 天', abnormal: '異常處理', abnormalValue: '超時自動提醒客服', expected: '預計 ',
      trackingStates: [['訂單已確認','訂單已進入 AURA 履約系統，返幣權益已鎖定。'],['倉庫揀貨','商品已分配至就近倉，正在復核規格與數量。'],['完成質檢打包','包裝、發票與鏈上正品憑證已完成綁定。'],['順豐攬收','承運商已攬收，包裹開始進入運輸網路。'],['幹線運輸中','包裹已離開 {from} 分撥中心，正發往目的城市。'],['到達本地網點','包裹已到達 {to} 配送網點，等待末端派送。'],['派送中','快遞員正在派送，請保持聯絡方式暢通。'],['已簽收','包裹已簽收，售後與返幣記錄可在本頁繼續查看。']]
    },
    en: {
      langLabel: 'Language', announce: 'Earn RWA on purchases · Default 30% token-back · Sign in with wallet to track holdings', logoSub: 'Curated Life',
      navHome: 'Home', navBrowse: 'Shop', navToken: 'Token', navProfile: 'Me', navCart: 'Cart',
      categories: { fashion: 'Fashion', tech: 'Electronics', home: 'Home', beauty: 'Beauty', gourmet: 'Gourmet', accessory: 'Jewelry', sport: 'Outdoor', drinks: 'Drinks' },
      catsAll: 'All', heroOverline: 'AURA · Consumer RWA Mall', heroTitle: 'Buy goods, <em>earn RWA</em>', heroText: 'Every order earns token rewards based on paid value. Product cards, cart, and token page estimate rewards in real time.',
      shopNow: 'Shop now', browseCats: 'Browse categories', trustShipTitle: 'Free SF shipping', trustShipText: 'Free over ¥299', trustReturnTitle: '7-day returns', trustReturnText: 'Easy returns and exchanges', trustProofTitle: 'On-chain proof', trustProofText: 'Wallet signature · Trusted record', trustFastTitle: 'Fast dispatch', trustFastText: 'Ships within 24h',
      collectionsOverline: 'Collections', collectionsTitle: 'Categories', collectionsText: 'Explore 8 categories, compare token-back estimates, then pick real-world products.', newOverline: 'New Arrivals', newTitle: 'New arrivals', newText: 'Mobile-first product cards show price, reputation, and RWA rewards at a glance.', bestOverline: 'Bestsellers', bestTitle: 'Bestsellers', bestText: 'Popular items are ready for quick add or detailed spec review.', viewAll: 'View all products',
      storyOverline: 'Our Story', storyTitle: 'Every piece should matter', storyP1: 'AURA believes true luxury is careful selection and well-judged detail, not a price tag.', storyP2: 'Less, but better. We would rather list one lasting product than fill your cart with noise.', storyStat1: 'Curated goods', storyStat2: 'Artisan partners', storyStat3: 'Repurchase intent', storyCta: 'Start shopping',
      newsletterOverline: 'Newsletter', newsletterTitle: 'Join AURA', newsletterText: 'Get new arrivals, member perks, and lifestyle inspiration.', newsletterPlaceholder: 'Enter your email', subscribe: 'Subscribe',
      browseTitle: 'All products', searchPlaceholder: 'Search products, categories, or keywords…', tokenTitle: 'RWA Token · Price chart', profileTitle: 'My AURA', profileSubtitle: 'Manage profile, RWA holdings, orders, and logistics tracking in one place.', homeCrumb: 'Home',
      footerText: 'Curated products inside EOS³ Chat with wallet login and trusted on-chain commerce.', helpCenter: 'Help', shippingFees: 'Shipping', returnPolicy: 'Returns', paymentMethods: 'Payments', faq: 'FAQ', aboutAura: 'About AURA', brandStory: 'Brand story', artisanPlan: 'Artisan plan', membership: 'Membership', joinUs: 'Join us', followUs: 'Follow us', copyright: '© 2026 AURA · Curated commerce',
      close: 'Close', addToCart: 'Add to cart', remove: 'Remove', addedCart: 'Added to cart · {name}', addedQty: 'Added {qty} · {name}', wish: 'Save', wished: 'Saved', unwished: 'Removed from saved', buyReward: 'Earn ≈{tokens} {symbol}', sold: '{count} sold', noResultsTitle: 'No products found', noResultsText: 'Try another keyword or browse all curated products.', searchResults: 'Results for “{q}”',
      cartCount: '{count} items', cartEmptyTitle: 'Your cart is empty', cartEmptyText: 'Pick a few favorites to start your AURA order.', continueShopping: 'Continue shopping', subtotal: 'Subtotal', shipping: 'Shipping', freeShipping: 'Free', freeShippingReached: 'Free SF shipping unlocked', needMoreFreeShipping: 'Add ¥{amount} more for free shipping', total: 'Total', checkoutReward: 'Estimated reward after checkout', checkoutRewardMeta: '(≈¥{value} · {rate}% back)', checkoutPreview: 'Preview order', checkoutWallet: 'Wallet checkout', checkoutConnect: 'Connect wallet & checkout',
      orderSuccessPreview: 'Order placed (preview)', paymentSuccess: 'Payment successful!', paymentFallback: 'Order recorded (wallet payment pending integration)', rewardIssued: 'Issued {tokens} {symbol} tokens (≈¥{value})', productSpecs: 'Specifications', productReward: 'Order reward', productRewardMeta: 'consumer RWA tokens ({rate}% of purchase value)', productDescGeneric: '{name} is an AURA-curated real-world product with quality checks, trusted fulfillment, and RWA token-back rewards.', productHighlights: { qualityChecked: 'Quality checked by AURA', rwaReward: 'RWA rewards on checkout', fastDispatch: 'Dispatched within 24 hours', afterSales: '7-day after-sales window' }, specCategory: 'Category', specFulfillment: 'Fulfillment', specReward: 'RWA reward', specAfterSales: 'After-sales', saveAmount: 'Save ¥{amount}', itemRating: '{rating} · {sold} sold · {tags}', authenticProduct: 'Curated item',
      connectWallet: 'Connect wallet', walletConnected: 'Wallet connected', connectInHost: 'Open in EOS³ Chat to connect wallet', connectFailed: 'Connection failed: {message}', previewMode: 'Preview', copied: 'Public key copied', myToken: 'My token', myOrders: 'My orders', myWishlist: 'Saved', copyPubkey: 'Copy public key', invalidEmail: 'Enter a valid email', subscribeSuccess: 'Subscribed',
      tokenPair: '{symbol} / CNY · Consumer RWA token', day: 'day', cumulative: 'total', myHolding: 'My holdings', currentValue: 'Current value', rewardCost: 'Reward cost', floatingPnl: 'Floating P/L', rewardMechanism: 'Reward mechanism', rewardMechanismText: 'Each purchase returns {rate}% value in {symbol} tokens: real goods plus token upside.', rewardRecords: 'Reward records', noRewards: 'No rewards yet. Checkout an order and tokens will arrive automatically.', order: 'Order', recentDays: 'Last {count} days', today: 'Today',
      accountStatus: 'Account status', accountConnected: 'Wallet connected', accountPreview: 'Preview mode', previewUser: 'Preview user', noWalletText: 'Wallet not connected · open in EOS³ Chat to sync identity', rwaHolding: 'RWA holdings', holdingValue: 'Holding value', orders: 'Orders', favorites: 'Saved', rewardRate: 'Reward rate', orderLogistics: 'Orders & logistics', demoOrder: 'Demo order', chooseOrder: 'Choose an order', noRealOrders: 'No real orders yet. A full demo tracking flow is shown here; checkout will generate your own parcel track.', logisticsTracking: 'Logistics tracking', logisticsDesc: '{name} is carried by {carrier}. Track pickup, transit, local arrival, delivery, and signed status.', carrier: 'Carrier', waybill: 'Tracking No.', eta: 'ETA', warehouse: 'AURA fulfillment', destinationCity: 'Destination', packageGoods: 'Package items', fulfillmentInfo: 'Fulfillment info', orderAmount: 'Order amount', orderStatus: 'Order status', paid: 'Paid', demo: 'Demo', previewOrder: 'Preview order', aftersale: 'After-sales', aftersaleValue: '7 days after receipt', abnormal: 'Exception handling', abnormalValue: 'Auto support alert on delay', expected: 'Expected ',
      trackingStates: [['Order confirmed','Order entered AURA fulfillment and token rewards are locked.'],['Picking','Items assigned to the nearest warehouse for SKU and quantity checks.'],['QC & packed','Packaging, invoice, and authenticity proof are bound.'],['Carrier pickup','Carrier picked up the parcel and it entered the transport network.'],['Line-haul transit','Parcel left the {from} hub and is heading to the destination city.'],['Local station','Parcel arrived at the {to} station and awaits last-mile delivery.'],['Out for delivery','Courier is delivering. Please keep your phone available.'],['Signed','Parcel signed. After-sales and reward records stay available here.']]
    },
    ja: {
      langLabel: '言語', announce: '購入で RWA 還元 · 標準 30% 相当トークン · ウォレットで保有確認', logoSub: '上質な暮らし', navHome: 'ホーム', navBrowse: '商品', navToken: 'トークン', navProfile: 'マイ', navCart: 'カート',
      categories: { fashion: 'ファッション', tech: 'デジタル', home: 'ホーム', beauty: 'ビューティー', gourmet: 'グルメ', accessory: 'ジュエリー', sport: 'アウトドア', drinks: 'ドリンク' },
      catsAll: 'すべて', heroOverline: 'AURA · 消費型 RWA モール', heroTitle: '買って、<em>RWA 還元</em>', heroText: '注文金額に応じてトークンを還元。商品、カート、トークン画面で報酬を即時確認できます。', shopNow: '今すぐ購入', browseCats: 'カテゴリー',
      collectionsTitle: 'カテゴリー', collectionsText: '8 つのカテゴリーから、RWA 還元を確認して商品を選べます。', newTitle: '新着商品', newText: '価格、評価、還元がスマホで見やすい新着商品。', bestTitle: '人気商品', bestText: '人気商品をすぐにカートへ、または詳細で仕様確認。', viewAll: 'すべての商品',
      trustShipTitle: '送料無料', trustShipText: '¥299 以上で無料', trustReturnTitle: '7日返品', trustReturnText: '安心の返品交換', trustProofTitle: 'オンチェーン証明', trustProofText: 'ウォレット署名 · 信頼記録', trustFastTitle: '高速発送', trustFastText: '24時間以内に出荷',
      browseTitle: 'すべての商品', searchPlaceholder: '商品、カテゴリー、キーワードを検索…', tokenTitle: 'RWA トークン · 価格チャート', profileTitle: 'My AURA', profileSubtitle: '個人情報、RWA 保有、注文、物流を一括管理。', homeCrumb: 'ホーム',
      addToCart: 'カートに追加', remove: '削除', buyReward: '約 {tokens} {symbol} 還元', cartCount: '{count} 点', cartEmptyTitle: 'カートは空です', cartEmptyText: 'お気に入りの商品を選びましょう。', subtotal: '小計', shipping: '送料', freeShipping: '無料', freeShippingReached: '送料無料', total: '合計', checkoutPreview: 'デモ注文', checkoutWallet: 'ウォレット決済', checkoutConnect: '接続して決済',
      productDescGeneric: '{name} は AURA が厳選した実物商品です。検品、信頼できる配送、RWA 還元に対応しています。', productHighlights: { qualityChecked: 'AURA 検品後に発送', rwaReward: '購入時に RWA 還元', fastDispatch: '24時間以内に出荷', afterSales: '受取後 7 日のサポート' }, specCategory: 'カテゴリー', specFulfillment: '配送', specReward: 'RWA 還元', specAfterSales: 'アフターサービス', saveAmount: '¥{amount} お得',
      connectWallet: 'ウォレット接続', walletConnected: 'ウォレット接続済み', connectInHost: 'EOS³ Chat で開いてウォレット接続', connectFailed: '接続失敗：{message}', previewMode: 'プレビュー', copied: '公開鍵をコピーしました', myToken: 'マイトークン', myOrders: '注文', myWishlist: '保存済み', copyPubkey: '公開鍵をコピー',
      profileTitle: 'My AURA', previewUser: 'プレビューユーザー', accountStatus: 'アカウント状態', accountConnected: '接続済み', accountPreview: 'プレビュー', noWalletText: 'ウォレット未接続 · EOS³ Chat で同期', rwaHolding: 'RWA 保有', holdingValue: '評価額', orders: '注文', favorites: '保存', rewardRate: '還元率', orderLogistics: '注文と配送', logisticsTracking: '配送追跡', carrier: '配送会社', waybill: '追跡番号', eta: '到着予定', warehouse: 'AURA 倉庫', destinationCity: '配送先', packageGoods: '梱包商品', fulfillmentInfo: '配送情報', orderAmount: '注文金額', orderStatus: '注文状態', paid: '支払い済み', demo: 'デモ', previewOrder: 'デモ注文', aftersale: 'アフターサービス', aftersaleValue: '受取後 7 日', abnormal: '異常対応', abnormalValue: '遅延時に自動通知', demoOrder: 'デモ注文', chooseOrder: '注文を選択', noRealOrders: '実注文はまだありません。デモの配送追跡を表示しています。', logisticsDesc: '{name} は {carrier} で配送中です。集荷、輸送、到着、配達、受領を確認できます。', expected: '予定 ',
      trackingStates: [['注文確認済み','注文が AURA 配送システムに入り、還元権益がロックされました。'],['倉庫でピッキング','最寄り倉庫で商品と数量を確認しています。'],['検品・梱包完了','梱包、請求書、正品証明を紐付けました。'],['配送会社が集荷','荷物が配送ネットワークに入りました。'],['幹線輸送中','荷物は {from} 拠点を出発し目的地へ向かっています。'],['地域拠点到着','荷物は {to} 拠点に到着し配達待ちです。'],['配達中','配達員が配送中です。'],['受領済み','荷物は受領済みです。']]
    },
    ko: {
      langLabel: '언어', announce: '구매 시 RWA 적립 · 기본 30% 상당 토큰 · 지갑 로그인으로 보유 확인', logoSub: '큐레이션 라이프', navHome: '홈', navBrowse: '상품', navToken: '토큰', navProfile: '마이', navCart: '장바구니',
      categories: { fashion: '패션', tech: '디지털', home: '홈리빙', beauty: '뷰티', gourmet: '고메', accessory: '주얼리', sport: '아웃도어', drinks: '주류' },
      catsAll: '전체', heroOverline: 'AURA · 소비형 RWA 몰', heroTitle: '구매하고 <em>RWA 적립</em>', heroText: '결제 금액 기준으로 토큰이 적립되며 상품, 장바구니, 토큰 페이지에서 보상을 확인할 수 있습니다.', shopNow: '쇼핑하기', browseCats: '카테고리',
      collectionsTitle: '카테고리', collectionsText: '8개 카테고리에서 토큰 적립 예상치를 보고 상품을 선택하세요.', newTitle: '신상품', newText: '가격, 평점, 적립 정보를 모바일에서 한눈에.', bestTitle: '인기 상품', bestText: '인기 상품을 빠르게 담거나 상세에서 스펙을 확인하세요.', viewAll: '전체 상품',
      trustShipTitle: '무료 배송', trustShipText: '¥299 이상 무료', trustReturnTitle: '7일 반품', trustReturnText: '간편 교환/반품', trustProofTitle: '온체인 정품', trustProofText: '지갑 서명 · 신뢰 기록', trustFastTitle: '빠른 출고', trustFastText: '24시간 내 출고',
      browseTitle: '전체 상품', searchPlaceholder: '상품, 카테고리, 키워드 검색…', tokenTitle: 'RWA 토큰 · 가격 차트', profileTitle: 'My AURA', profileSubtitle: '프로필, RWA 보유, 주문 및 배송 추적을 한곳에서 관리합니다.', homeCrumb: '홈',
      addToCart: '장바구니 담기', remove: '삭제', buyReward: '≈{tokens} {symbol} 적립', cartCount: '{count}개 상품', cartEmptyTitle: '장바구니가 비어 있습니다', cartEmptyText: '마음에 드는 상품을 담아보세요.', subtotal: '상품 금액', shipping: '배송비', freeShipping: '무료', freeShippingReached: '무료 배송 적용', total: '합계', checkoutPreview: '데모 주문', checkoutWallet: '지갑 결제', checkoutConnect: '연결 후 결제',
      productDescGeneric: '{name} 상품은 AURA가 선별한 실물 상품으로, 검수 출고와 신뢰 배송, RWA 적립을 지원합니다.', productHighlights: { qualityChecked: 'AURA 검수 후 출고', rwaReward: '결제 시 RWA 적립', fastDispatch: '24시간 내 출고', afterSales: '수령 후 7일 AS' }, specCategory: '카테고리', specFulfillment: '배송 처리', specReward: 'RWA 적립', specAfterSales: 'AS', saveAmount: '¥{amount} 절약',
      connectWallet: '지갑 연결', walletConnected: '지갑 연결됨', connectInHost: 'EOS³ Chat에서 열어 지갑 연결', connectFailed: '연결 실패: {message}', previewMode: '미리보기', copied: '공개키 복사됨', myToken: '내 토큰', myOrders: '내 주문', myWishlist: '저장됨', copyPubkey: '공개키 복사',
      previewUser: '미리보기 사용자', accountStatus: '계정 상태', accountConnected: '지갑 연결됨', accountPreview: '미리보기', noWalletText: '지갑 미연결 · EOS³ Chat에서 동기화', rwaHolding: 'RWA 보유', holdingValue: '보유 가치', orders: '주문', favorites: '저장', rewardRate: '적립률', orderLogistics: '주문/배송', logisticsTracking: '배송 추적', carrier: '배송사', waybill: '운송장', eta: '도착 예정', warehouse: 'AURA 물류창고', destinationCity: '도착지', packageGoods: '포장 상품', fulfillmentInfo: '처리 정보', orderAmount: '주문 금액', orderStatus: '주문 상태', paid: '결제 완료', demo: '데모', previewOrder: '데모 주문', aftersale: 'AS 기간', aftersaleValue: '수령 후 7일', abnormal: '이상 처리', abnormalValue: '지연 시 자동 알림', demoOrder: '데모 주문', chooseOrder: '주문 선택', noRealOrders: '아직 실제 주문이 없습니다. 데모 배송 추적을 표시합니다.', logisticsDesc: '{name} 상품은 {carrier}로 배송 중입니다.', expected: '예정 ',
      trackingStates: [['주문 확인','주문이 AURA 처리 시스템에 등록되고 적립 권리가 잠겼습니다.'],['창고 피킹','가까운 창고에서 상품과 수량을 확인 중입니다.'],['검수/포장 완료','포장과 정품 증명이 연결되었습니다.'],['배송사 집하','배송사가 상품을 집하했습니다.'],['간선 이동 중','상품이 {from} 허브를 떠나 목적지로 이동 중입니다.'],['지역 센터 도착','상품이 {to} 센터에 도착했습니다.'],['배송 중','기사님이 배송 중입니다.'],['수령 완료','상품이 수령되었습니다.']]
    },
    vi: {
      langLabel: 'Ngôn ngữ', announce: 'Mua hàng nhận RWA · mặc định hoàn 30% token · đăng nhập ví để theo dõi', logoSub: 'Sống chọn lọc', navHome: 'Trang chủ', navBrowse: 'Mua sắm', navToken: 'Token', navProfile: 'Tôi', navCart: 'Giỏ hàng',
      categories: { fashion: 'Thời trang', tech: 'Điện tử', home: 'Nhà cửa', beauty: 'Làm đẹp', gourmet: 'Ẩm thực', accessory: 'Trang sức', sport: 'Ngoài trời', drinks: 'Đồ uống' },
      catsAll: 'Tất cả', heroOverline: 'AURA · Sàn RWA tiêu dùng', heroTitle: 'Mua hàng, <em>nhận RWA</em>', heroText: 'Mỗi đơn hàng hoàn token theo giá trị thanh toán. Thẻ sản phẩm, giỏ hàng và trang token đều ước tính phần thưởng tức thời.', shopNow: 'Mua ngay', browseCats: 'Danh mục',
      collectionsTitle: 'Danh mục', collectionsText: '8 danh mục với ước tính hoàn token trước khi mua.', newTitle: 'Hàng mới', newText: 'Giá, đánh giá và phần thưởng hiển thị rõ trên di động.', bestTitle: 'Bán chạy', bestText: 'Sản phẩm phổ biến để thêm nhanh hoặc xem chi tiết.', viewAll: 'Xem tất cả',
      trustShipTitle: 'Miễn phí vận chuyển', trustShipText: 'Miễn phí từ ¥299', trustReturnTitle: 'Đổi trả 7 ngày', trustReturnText: 'Đổi trả dễ dàng', trustProofTitle: 'Chứng thực on-chain', trustProofText: 'Chữ ký ví · bản ghi tin cậy', trustFastTitle: 'Gửi nhanh', trustFastText: 'Xuất kho trong 24h',
      browseTitle: 'Tất cả sản phẩm', searchPlaceholder: 'Tìm sản phẩm, danh mục hoặc từ khóa…', tokenTitle: 'RWA Token · Biểu đồ giá', profileTitle: 'AURA của tôi', profileSubtitle: 'Quản lý hồ sơ, RWA, đơn hàng và vận chuyển.', homeCrumb: 'Trang chủ',
      addToCart: 'Thêm vào giỏ', remove: 'Xóa', buyReward: 'Nhận ≈{tokens} {symbol}', cartCount: '{count} sản phẩm', cartEmptyTitle: 'Giỏ hàng trống', cartEmptyText: 'Chọn vài món yêu thích để bắt đầu.', subtotal: 'Tạm tính', shipping: 'Vận chuyển', freeShipping: 'Miễn phí', freeShippingReached: 'Đã miễn phí vận chuyển', total: 'Tổng', checkoutPreview: 'Đặt thử', checkoutWallet: 'Thanh toán ví', checkoutConnect: 'Kết nối ví & thanh toán',
      productDescGeneric: '{name} là sản phẩm thực được AURA tuyển chọn, có kiểm định, xử lý đơn tin cậy và phần thưởng RWA.', productHighlights: { qualityChecked: 'AURA kiểm định trước khi gửi', rwaReward: 'Nhận RWA khi thanh toán', fastDispatch: 'Xuất kho trong 24 giờ', afterSales: 'Hỗ trợ 7 ngày sau khi nhận' }, specCategory: 'Danh mục', specFulfillment: 'Xử lý đơn', specReward: 'Thưởng RWA', specAfterSales: 'Hậu mãi', saveAmount: 'Tiết kiệm ¥{amount}',
      connectWallet: 'Kết nối ví', walletConnected: 'Đã kết nối ví', connectInHost: 'Mở trong EOS³ Chat để kết nối ví', connectFailed: 'Kết nối thất bại: {message}', previewMode: 'Xem trước', copied: 'Đã sao chép khóa công khai', myToken: 'Token của tôi', myOrders: 'Đơn hàng của tôi', myWishlist: 'Đã lưu', copyPubkey: 'Sao chép khóa công khai',
      previewUser: 'Người dùng xem trước', accountStatus: 'Trạng thái tài khoản', accountConnected: 'Đã kết nối ví', accountPreview: 'Xem trước', noWalletText: 'Chưa kết nối ví · mở trong EOS³ Chat để đồng bộ', rwaHolding: 'RWA đang giữ', holdingValue: 'Giá trị', orders: 'Đơn hàng', favorites: 'Đã lưu', rewardRate: 'Tỷ lệ hoàn', orderLogistics: 'Đơn hàng & vận chuyển', logisticsTracking: 'Theo dõi vận chuyển', carrier: 'Đơn vị vận chuyển', waybill: 'Mã vận đơn', eta: 'Dự kiến nhận', warehouse: 'Kho AURA', destinationCity: 'Điểm đến', packageGoods: 'Sản phẩm trong gói', fulfillmentInfo: 'Thông tin xử lý', orderAmount: 'Giá trị đơn', orderStatus: 'Trạng thái đơn', paid: 'Đã thanh toán', demo: 'Demo', previewOrder: 'Đơn thử', aftersale: 'Hậu mãi', aftersaleValue: '7 ngày sau khi nhận', abnormal: 'Xử lý bất thường', abnormalValue: 'Tự nhắc CSKH khi trễ', demoOrder: 'Đơn demo', chooseOrder: 'Chọn đơn hàng', noRealOrders: 'Chưa có đơn thật. Đang hiển thị luồng vận chuyển mẫu.', logisticsDesc: '{name} đang được vận chuyển bởi {carrier}.', expected: 'Dự kiến ',
      trackingStates: [['Đã xác nhận đơn','Đơn đã vào hệ thống AURA và quyền nhận token đã được khóa.'],['Lấy hàng trong kho','Sản phẩm được phân đến kho gần nhất để kiểm tra.'],['Kiểm định & đóng gói','Đóng gói và chứng thực đã hoàn tất.'],['Đơn vị vận chuyển nhận hàng','Gói hàng đã vào mạng lưới vận chuyển.'],['Đang vận chuyển tuyến chính','Gói rời trung tâm {from} và đi đến thành phố đích.'],['Đến trạm địa phương','Gói đã đến trạm {to}.'],['Đang giao','Shipper đang giao hàng.'],['Đã ký nhận','Gói hàng đã được nhận.']]
    },
    fr: {
      langLabel: 'Langue', announce: 'Achats avec RWA · 30 % de tokens par défaut · portefeuille pour suivre vos avoirs', logoSub: 'Vie sélectionnée', navHome: 'Accueil', navBrowse: 'Boutique', navToken: 'Token', navProfile: 'Moi', navCart: 'Panier',
      categories: { fashion: 'Mode', tech: 'Électronique', home: 'Maison', beauty: 'Beauté', gourmet: 'Gourmet', accessory: 'Bijoux', sport: 'Outdoor', drinks: 'Boissons' },
      catsAll: 'Tout', heroOverline: 'AURA · Mall RWA consommateur', heroTitle: 'Achetez, <em>gagnez RWA</em>', heroText: 'Chaque commande génère des tokens selon le montant payé. Les récompenses sont estimées en temps réel.', shopNow: 'Acheter', browseCats: 'Catégories',
      collectionsTitle: 'Catégories', collectionsText: '8 catégories avec estimation des récompenses avant achat.', newTitle: 'Nouveautés', newText: 'Prix, avis et récompenses visibles d’un coup d’œil sur mobile.', bestTitle: 'Meilleures ventes', bestText: 'Ajoutez rapidement ou consultez les détails.', viewAll: 'Voir tous les produits',
      trustShipTitle: 'Livraison offerte', trustShipText: 'Offerte dès ¥299', trustReturnTitle: 'Retour 7 jours', trustReturnText: 'Échange simple', trustProofTitle: 'Preuve on-chain', trustProofText: 'Signature wallet · preuve fiable', trustFastTitle: 'Expédition rapide', trustFastText: 'Départ sous 24h',
      browseTitle: 'Tous les produits', searchPlaceholder: 'Rechercher produits, catégories ou mots-clés…', tokenTitle: 'Token RWA · Courbe de prix', profileTitle: 'Mon AURA', profileSubtitle: 'Profil, avoirs RWA, commandes et suivi logistique.', homeCrumb: 'Accueil',
      addToCart: 'Ajouter', remove: 'Retirer', buyReward: 'Gagnez ≈{tokens} {symbol}', cartCount: '{count} articles', cartEmptyTitle: 'Votre panier est vide', cartEmptyText: 'Choisissez quelques articles pour commencer.', subtotal: 'Sous-total', shipping: 'Livraison', freeShipping: 'Offerte', freeShippingReached: 'Livraison offerte', total: 'Total', checkoutPreview: 'Commande démo', checkoutWallet: 'Paiement wallet', checkoutConnect: 'Connecter & payer',
      productDescGeneric: '{name} est un produit physique sélectionné par AURA, avec contrôle qualité, exécution fiable et récompenses RWA.', productHighlights: { qualityChecked: 'Contrôle qualité AURA', rwaReward: 'Récompenses RWA au paiement', fastDispatch: 'Expédition sous 24 h', afterSales: 'SAV 7 jours après réception' }, specCategory: 'Catégorie', specFulfillment: 'Exécution', specReward: 'Récompense RWA', specAfterSales: 'SAV', saveAmount: 'Économisez ¥{amount}',
      connectWallet: 'Connecter wallet', walletConnected: 'Wallet connecté', connectInHost: 'Ouvrez dans EOS³ Chat pour connecter le wallet', connectFailed: 'Échec de connexion : {message}', previewMode: 'Aperçu', copied: 'Clé publique copiée', myToken: 'Mon token', myOrders: 'Mes commandes', myWishlist: 'Favoris', copyPubkey: 'Copier la clé publique',
      previewUser: 'Utilisateur démo', accountStatus: 'Statut du compte', accountConnected: 'Wallet connecté', accountPreview: 'Mode aperçu', noWalletText: 'Wallet non connecté · ouvrez dans EOS³ Chat', rwaHolding: 'Avoirs RWA', holdingValue: 'Valeur', orders: 'Commandes', favorites: 'Favoris', rewardRate: 'Taux', orderLogistics: 'Commandes & livraison', logisticsTracking: 'Suivi logistique', carrier: 'Transporteur', waybill: 'N° suivi', eta: 'Livraison estimée', warehouse: 'Entrepôt AURA', destinationCity: 'Destination', packageGoods: 'Articles du colis', fulfillmentInfo: 'Infos logistiques', orderAmount: 'Montant', orderStatus: 'Statut', paid: 'Payée', demo: 'Démo', previewOrder: 'Commande démo', aftersale: 'SAV', aftersaleValue: '7 jours après réception', abnormal: 'Incident', abnormalValue: 'Alerte support en cas de retard', demoOrder: 'Commande démo', chooseOrder: 'Choisir une commande', noRealOrders: 'Aucune commande réelle. Un suivi complet de démonstration est affiché.', logisticsDesc: '{name} est transporté par {carrier}.', expected: 'Prévu ',
      trackingStates: [['Commande confirmée','La commande est entrée dans le système AURA et les récompenses sont verrouillées.'],['Préparation','Les articles sont affectés à l’entrepôt le plus proche.'],['Contrôle & emballage','Emballage et preuve d’authenticité terminés.'],['Pris en charge','Le transporteur a pris le colis.'],['Transport principal','Le colis a quitté le hub {from}.'],['Agence locale','Le colis est arrivé à {to}.'],['En livraison','Le livreur est en route.'],['Livré','Le colis a été réceptionné.']]
    },
    th: {
      langLabel: 'ภาษา', announce: 'ซื้อแล้วรับ RWA · คืนโทเคนมูลค่า 30% · ล็อกอินวอลเล็ตเพื่อติดตาม', logoSub: 'ไลฟ์สไตล์คัดสรร', navHome: 'หน้าแรก', navBrowse: 'สินค้า', navToken: 'โทเคน', navProfile: 'ของฉัน', navCart: 'รถเข็น',
      categories: { fashion: 'แฟชั่น', tech: 'อิเล็กทรอนิกส์', home: 'บ้าน', beauty: 'ความงาม', gourmet: 'อาหาร', accessory: 'เครื่องประดับ', sport: 'เอาต์ดอร์', drinks: 'เครื่องดื่ม' },
      catsAll: 'ทั้งหมด', heroOverline: 'AURA · Consumer RWA Mall', heroTitle: 'ซื้อสินค้า <em>รับ RWA</em>', heroText: 'ทุกคำสั่งซื้อรับโทเคนตามยอดชำระ พร้อมคำนวณรางวัลบนสินค้า รถเข็น และหน้าโทเคนแบบทันที', shopNow: 'ซื้อเลย', browseCats: 'หมวดหมู่',
      collectionsTitle: 'หมวดหมู่', collectionsText: 'เลือกจาก 8 หมวดหมู่ พร้อมดูประมาณการรับโทเคนก่อนซื้อ', newTitle: 'สินค้าใหม่', newText: 'ดูราคา รีวิว และรางวัลบนมือถือได้ชัดเจน', bestTitle: 'ขายดี', bestText: 'เพิ่มลงรถเข็นได้ทันทีหรือดูรายละเอียดสินค้า', viewAll: 'ดูสินค้าทั้งหมด',
      trustShipTitle: 'ส่งฟรี', trustShipText: 'ฟรีเมื่อครบ ¥299', trustReturnTitle: 'คืนได้ 7 วัน', trustReturnText: 'เปลี่ยนคืนง่าย', trustProofTitle: 'หลักฐานบนเชน', trustProofText: 'ลายเซ็นวอลเล็ต · บันทึกเชื่อถือได้', trustFastTitle: 'ส่งเร็ว', trustFastText: 'ออกจากคลังใน 24 ชม.',
      browseTitle: 'สินค้าทั้งหมด', searchPlaceholder: 'ค้นหาสินค้า หมวดหมู่ หรือคีย์เวิร์ด…', tokenTitle: 'RWA Token · กราฟราคา', profileTitle: 'AURA ของฉัน', profileSubtitle: 'จัดการโปรไฟล์ RWA คำสั่งซื้อ และการติดตามพัสดุ', homeCrumb: 'หน้าแรก',
      addToCart: 'เพิ่มลงรถเข็น', remove: 'ลบ', buyReward: 'รับ ≈{tokens} {symbol}', cartCount: '{count} รายการ', cartEmptyTitle: 'รถเข็นว่าง', cartEmptyText: 'เลือกสินค้าที่ชอบเพื่อเริ่มสั่งซื้อ', subtotal: 'ยอดสินค้า', shipping: 'ค่าส่ง', freeShipping: 'ฟรี', freeShippingReached: 'ส่งฟรีแล้ว', total: 'รวม', checkoutPreview: 'สั่งซื้อเดโม', checkoutWallet: 'จ่ายด้วยวอลเล็ต', checkoutConnect: 'เชื่อมต่อและจ่าย',
      productDescGeneric: '{name} เป็นสินค้าจริงที่ AURA คัดสรร พร้อมตรวจคุณภาพ การจัดส่งที่เชื่อถือได้ และรางวัล RWA', productHighlights: { qualityChecked: 'ตรวจคุณภาพโดย AURA', rwaReward: 'รับ RWA เมื่อชำระเงิน', fastDispatch: 'ออกจากคลังใน 24 ชม.', afterSales: 'บริการหลังขาย 7 วันหลังรับ' }, specCategory: 'หมวดหมู่', specFulfillment: 'การจัดส่ง', specReward: 'รางวัล RWA', specAfterSales: 'หลังการขาย', saveAmount: 'ประหยัด ¥{amount}',
      connectWallet: 'เชื่อมต่อวอลเล็ต', walletConnected: 'เชื่อมต่อวอลเล็ตแล้ว', connectInHost: 'เปิดใน EOS³ Chat เพื่อเชื่อมต่อวอลเล็ต', connectFailed: 'เชื่อมต่อไม่สำเร็จ: {message}', previewMode: 'โหมดตัวอย่าง', copied: 'คัดลอกกุญแจสาธารณะแล้ว', myToken: 'โทเคนของฉัน', myOrders: 'คำสั่งซื้อของฉัน', myWishlist: 'บันทึกไว้', copyPubkey: 'คัดลอกกุญแจสาธารณะ',
      previewUser: 'ผู้ใช้ตัวอย่าง', accountStatus: 'สถานะบัญชี', accountConnected: 'เชื่อมต่อวอลเล็ตแล้ว', accountPreview: 'โหมดตัวอย่าง', noWalletText: 'ยังไม่เชื่อมวอลเล็ต · เปิดใน EOS³ Chat เพื่อซิงก์', rwaHolding: 'ถือครอง RWA', holdingValue: 'มูลค่า', orders: 'คำสั่งซื้อ', favorites: 'บันทึก', rewardRate: 'อัตราคืน', orderLogistics: 'คำสั่งซื้อและพัสดุ', logisticsTracking: 'ติดตามพัสดุ', carrier: 'ผู้ขนส่ง', waybill: 'เลขพัสดุ', eta: 'คาดว่าจะถึง', warehouse: 'คลัง AURA', destinationCity: 'ปลายทาง', packageGoods: 'สินค้าในพัสดุ', fulfillmentInfo: 'ข้อมูลจัดส่ง', orderAmount: 'ยอดคำสั่งซื้อ', orderStatus: 'สถานะคำสั่งซื้อ', paid: 'ชำระแล้ว', demo: 'เดโม', previewOrder: 'คำสั่งซื้อเดโม', aftersale: 'บริการหลังขาย', aftersaleValue: '7 วันหลังรับสินค้า', abnormal: 'จัดการผิดปกติ', abnormalValue: 'แจ้งเตือนอัตโนมัติเมื่อช้า', demoOrder: 'คำสั่งซื้อเดโม', chooseOrder: 'เลือกคำสั่งซื้อ', noRealOrders: 'ยังไม่มีคำสั่งซื้อจริง กำลังแสดงตัวอย่างการติดตามพัสดุ', logisticsDesc: '{name} กำลังจัดส่งโดย {carrier}', expected: 'คาดว่า ',
      trackingStates: [['ยืนยันคำสั่งซื้อ','คำสั่งซื้อเข้าสู่ระบบ AURA และล็อกรางวัลแล้ว'],['หยิบสินค้า','คลังกำลังตรวจสินค้าและจำนวน'],['ตรวจและแพ็กแล้ว','แพ็กสินค้าและผูกหลักฐานเรียบร้อย'],['ผู้ขนส่งรับพัสดุ','พัสดุเข้าสู่เครือข่ายขนส่งแล้ว'],['ขนส่งระหว่างเมือง','พัสดุออกจากศูนย์ {from} ไปยังปลายทาง'],['ถึงศูนย์ปลายทาง','พัสดุถึงศูนย์ {to} แล้ว'],['กำลังนำส่ง','พนักงานกำลังนำส่ง'],['เซ็นรับแล้ว','รับพัสดุเรียบร้อยแล้ว']]
    },
  };

  function deepGet(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] != null ? acc[key] : undefined), obj);
  }

  function format(str, vars) {
    if (!vars) return str;
    return String(str).replace(/\{(\w+)\}/g, (_, key) => (vars[key] != null ? vars[key] : ''));
  }

  function current() {
    const saved = localStorage.getItem('aura_locale');
    if (packs[saved]) return saved;
    const nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('zh-tw') || nav.startsWith('zh-hk')) return 'zh-TW';
    if (nav.startsWith('ja')) return 'ja';
    if (nav.startsWith('ko')) return 'ko';
    if (nav.startsWith('vi')) return 'vi';
    if (nav.startsWith('fr')) return 'fr';
    if (nav.startsWith('th')) return 'th';
    if (nav.startsWith('en')) return 'en';
    return 'zh-CN';
  }

  let locale = current();

  function t(key, vars) {
    const active = packs[locale] || zhCN;
    const value = deepGet(active, key);
    const english = locale === 'zh-CN' || locale === 'zh-TW' ? undefined : deepGet(packs.en, key);
    const fallback = deepGet(zhCN, key);
    return format(value != null ? value : english != null ? english : fallback != null ? fallback : key, vars);
  }

  function setLocale(next) {
    if (!packs[next]) return;
    locale = next;
    localStorage.setItem('aura_locale', next);
    applyStatic();
    window.dispatchEvent(new CustomEvent('aura:localechange', { detail: { locale } }));
  }

  function applyStatic(root = document) {
    if (root === document) document.documentElement.lang = locale;
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder)); });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    const sel = root.querySelector('#langSelect');
    if (sel) sel.value = locale;
  }

  function init() {
    const sel = document.querySelector('#langSelect');
    if (sel) {
      sel.innerHTML = LOCALES.map(([code, label]) => `<option value="${code}">${label}</option>`).join('');
      sel.value = locale;
      sel.addEventListener('change', (e) => setLocale(e.target.value));
    }
    applyStatic();
  }

  window.I18N = {
    locales: LOCALES,
    t,
    get locale() { return locale; },
    setLocale,
    applyStatic,
    cat: (id) => t(`categories.${id}`),
    raw: (key) => {
      const active = packs[locale] || zhCN;
      const value = deepGet(active, key);
      const fallback = deepGet(zhCN, key);
      return value != null ? value : fallback;
    },
    states: () => {
      const active = packs[locale] || zhCN;
      return active.trackingStates || zhCN.trackingStates;
    },
  };

  document.addEventListener('DOMContentLoaded', init);
})();
