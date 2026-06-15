/* ============================================================
   AURA · 臻选 — 商品数据（扩充包）
   向已存在的 window.AURA_DATA 追加分类与商品。
   不修改 data.js；本文件以 IIFE 形式自执行并做容错。
   ============================================================ */

(function () {
  const D = window.AURA_DATA;
  if (!D || !D.CATEGORIES || !D.PRODUCTS) return; // 容错：底座未就绪则跳过

  // 1) 新增分类（避开已有 id：fashion/tech/home/beauty/gourmet/accessory）
  const exist = new Set(D.CATEGORIES.map((c) => c.id));
  [
    { id: 'sport',  name: '运动户外', en: 'Sports & Outdoors', img: 'sport,outdoor' },
    { id: 'drinks', name: '酒水醇饮', en: 'Fine Drinks',       img: 'wine,whisky' },
  ].forEach((c) => { if (!exist.has(c.id)) D.CATEGORIES.push(c); });

  // 2) 新增商品（id 从 31 连续递增，避开 1–30）
  const more = [
    // —— 时尚服饰（补） ——
    { id: 31, cat: 'fashion', name: '精纺羊毛西装外套', en: 'Worsted Wool Blazer', price: 2280, orig: 2680, img: 'blazer,suit',
      rating: 4.8, sold: 720, tags: ['经典'],
      desc: '采用 Super 120s 精纺羊毛，半麻衬塑形挺括有型。微收腰版型勾勒利落肩线，通勤与正式场合皆从容得体。',
      highlights: ['Super 120s 精纺羊毛', '半麻衬手工塑形', '四开衩袖口可解扣', '微收腰立体剪裁'],
      specs: { 材质: '100% 精纺羊毛', 衬里: '半麻衬', 产地: '宁波', 颜色: '炭灰 / 藏青 / 燕麦' } },
    { id: 32, cat: 'fashion', name: '长绒棉府绸衬衫', en: 'Supima Poplin Shirt', price: 560, img: 'shirt,white',
      rating: 4.7, sold: 1640, tags: ['热销'],
      desc: '匹马长绒棉府绸面料，丝滑细腻不易皱。经典领型搭配合身版型，正装休闲两相宜，是衣橱里的基本款主力。',
      highlights: ['匹马长绒棉', '免烫抗皱处理', '贝壳纽扣', '合身修身版型'],
      specs: { 材质: '100% 匹马棉', 支数: '100 支双股', 产地: '苏州', 颜色: '白 / 天蓝 / 浅粉' } },
    { id: 33, cat: 'fashion', name: '双面羊毛大衣', en: 'Double-Face Wool Coat', price: 2980, orig: 3480, img: 'coat,wool',
      rating: 4.9, sold: 480, tags: ['限量'],
      desc: '双面羊毛无衬里工艺，正反皆可成衣，轻盈保暖。手工绗缝边线干净利落，茧型廓形包容慵懒又不失气场。',
      highlights: ['双面羊毛 · 无衬里', '手工绗缝边', '茧型廓形剪裁', '内置暗扣门襟'],
      specs: { 材质: '90% 羊毛 / 10% 羊绒', 工艺: '双面手工缝制', 产地: '意大利面料 · 国内成衣', 颜色: '驼 / 灰 / 黑' } },

    // —— 数码电子（补） ——
    { id: 34, cat: 'tech', name: '入耳式主动降噪耳机', en: 'ANC Wireless Earbuds', price: 999, orig: 1199, img: 'earbuds,wireless',
      rating: 4.7, sold: 4100, tags: ['热销'],
      desc: '双麦克风自适应降噪，地铁通勤瞬间安静。10mm 动圈单元低频饱满，单次续航 8 小时，配合充电盒可达 32 小时。',
      highlights: ['自适应主动降噪', '10mm 动圈单元', '入耳检测自动播放', '充电盒共 32h'],
      specs: { 单元: '10mm 动圈', 续航: '8h / 共 32h', 蓝牙: '5.3 · AAC', 防水: 'IPX4' } },
    { id: 35, cat: 'tech', name: '65W 氮化镓三口充电器', en: '65W GaN Charger', price: 199, img: 'charger,usb',
      rating: 4.8, sold: 5600, tags: ['热销'],
      desc: '氮化镓技术，体积小巧却能轻松带动笔电。双 C 口加一 A 口，手机平板电脑一并补能，出差旅行一只足矣。',
      highlights: ['第三代氮化镓', '双 C 口 + 单 A 口', '最高单口 65W', '折叠插脚便携'],
      specs: { 功率: '65W 总输出', 接口: '2×USB-C / 1×USB-A', 协议: 'PD3.0 / PPS', 重量: '110g' } },
    { id: 36, cat: 'tech', name: '智能恒温电热水壶', en: 'Smart Temperature Kettle', price: 459, orig: 539, img: 'kettle,kitchen',
      rating: 4.6, sold: 2380, tags: ['新品'],
      desc: '316 不锈钢内胆，五档精准控温，冲茶冲咖啡各得其宜。鹅颈细嘴出水稳定可控，恒温底座保温长达 12 小时。',
      highlights: ['316 食品级内胆', '五档精准控温', '鹅颈细嘴注水', '12h 恒温保温'],
      specs: { 容量: '0.8L', 材质: '316 不锈钢', 控温: '40–100℃ 五档', 功率: '1200W' } },

    // —— 家居生活（补） ——
    { id: 37, cat: 'home', name: '羊毛手工编织地毯', en: 'Hand-Woven Wool Rug', price: 1880, orig: 2280, img: 'rug,carpet',
      rating: 4.8, sold: 360, tags: ['限量'],
      desc: '新西兰羊毛手工编织，绒面柔厚踩感扎实。低饱和莫兰迪配色，铺于客厅或卧室，瞬间提升空间的松弛质感。',
      highlights: ['新西兰羊毛', '手工编织绒面', '莫兰迪低饱和配色', '防滑底布'],
      specs: { 材质: '100% 羊毛', 工艺: '手工编织', 尺寸: '160×230cm', 厚度: '12mm' } },
    { id: 38, cat: 'home', name: '加湿香薰一体扩香机', en: 'Humidifier Diffuser', price: 399, img: 'diffuser,humidifier',
      rating: 4.7, sold: 1920, tags: ['新品'],
      desc: '超声波雾化静音运行，加湿与香薰一机两用。氛围灯柔和过渡，搭配单方精油营造放松的居家空气。',
      highlights: ['超声波静音雾化', '加湿 + 香薰一体', '七彩氛围灯', '缺水自动断电'],
      specs: { 容量: '300ml', 雾化: '超声波', 续航: '约 8h', 功率: '12W' } },
    { id: 39, cat: 'home', name: '全棉华夫格浴巾', en: 'Waffle Cotton Bath Towel', price: 168, img: 'towel,bathroom',
      rating: 4.6, sold: 3060, tags: [],
      desc: '全棉华夫格织法，吸水速干不易闷。蓬松透气越洗越软，日常沐浴或健身房随行都干爽舒适。',
      highlights: ['全棉华夫格', '吸水速干', 'A 类亲肤标准', '不易掉毛'],
      specs: { 材质: '100% 棉', 克重: '380g/㎡', 尺寸: '70×140cm', 颜色: '本白 / 浅灰 / 豆绿' } },

    // —— 美妆个护（补） ——
    { id: 40, cat: 'beauty', name: '玻尿酸保湿面霜', en: 'Hyaluronic Moisturizer', price: 329, orig: 389, img: 'cream,skincare',
      rating: 4.7, sold: 3400, tags: ['热销'],
      desc: '多重分子量玻尿酸分层补水，质地清润不黏腻。建立肌肤水润屏障，四季锁水，妆前打底也服帖。',
      highlights: ['多重玻尿酸', '清润不黏腻', '无香精配方', '妆前可用'],
      specs: { 净含量: '50ml', 核心成分: '玻尿酸 / 神经酰胺', 肤质: '全肤质', 产地: '韩国' } },
    { id: 41, cat: 'beauty', name: '天然鬃毛梳礼盒', en: 'Boar Bristle Brush Set', price: 259, img: 'hairbrush,beauty',
      rating: 4.6, sold: 1280, tags: [],
      desc: '天然鬃毛混合气垫，顺滑梳理减少静电与毛躁。榉木手柄温润握感，搭配便携小梳，居家出行都体面。',
      highlights: ['天然鬃毛 + 气垫', '减少静电毛躁', '榉木手柄', '附便携小梳'],
      specs: { 材质: '猪鬃毛 / 榉木', 套装: '大梳 + 便携梳', 适用: '各种发质', 产地: '德国' } },

    // —— 臻味食选（补） ——
    { id: 42, cat: 'gourmet', name: '冷萃咖啡液浓缩', en: 'Cold Brew Concentrate', price: 128, img: 'coffee,coldbrew',
      rating: 4.7, sold: 2240, tags: ['新品'],
      desc: '低温长时间萃取的咖啡浓缩液，醇厚顺滑酸感低。兑水兑奶皆可，冰镇饮用尤为清爽，三秒得到一杯好咖啡。',
      highlights: ['低温冷萃 18 小时', '0 添加蔗糖', '兑水兑奶皆宜', '独立小瓶分装'],
      specs: { 净含量: '6×25ml', 工艺: '低温冷萃', 配料: '咖啡液 / 纯净水', 保质期: '冷藏 12 个月' } },
    { id: 43, cat: 'gourmet', name: '日式手工挂面礼盒', en: 'Handmade Somen Noodle Box', price: 158, img: 'noodles,gourmet',
      rating: 4.6, sold: 980, tags: [],
      desc: '小麦粉手工延展拉制的细挂面，久煮不烂口感爽滑。一束一食用量分装，煮汤拌面三两分钟即成一餐。',
      highlights: ['手工延展拉制', '久煮爽滑不烂', '小束独立分装', '礼盒精装'],
      specs: { 配料: '小麦粉 / 食盐 / 水', 规格: '50g×18 束', 产地: '日本', 保质期: '24 个月' } },
    { id: 44, cat: 'gourmet', name: '原蜜山花蜂蜜', en: 'Raw Wildflower Honey', price: 198, orig: 238, img: 'honey,jar',
      rating: 4.8, sold: 1560, tags: ['热销'],
      desc: '深山百花源蜜，未经高温浓缩，保留天然花香与活性。质地浓稠挂瓶，冲水调茶都是一勺的甜润。',
      highlights: ['原蜜未浓缩', '天然百花蜜源', '浓稠挂瓶', '玻璃罐装'],
      specs: { 蜜种: '百花蜜', 净含量: '500g', 产地: '云南高山', 保质期: '24 个月' } },

    // —— 配饰珠宝（补） ——
    { id: 45, cat: 'accessory', name: '925 银珍珠耳环', en: 'Pearl Silver Earrings', price: 460, img: 'earrings,pearl',
      rating: 4.8, sold: 1380, tags: ['新品'],
      desc: '天然淡水珍珠搭配 925 银托，光泽温润优雅。简约设计百搭各类场合，从日常通勤到正式晚宴都恰如其分。',
      highlights: ['天然淡水珍珠', '925 银针防过敏', '珠光圆润饱满', '附鉴定证书'],
      specs: { 材质: '925 银 / 淡水珍珠', 珠径: '7–8mm', 重量: '约 3.2g', 附赠: '鉴定证书' } },
    { id: 46, cat: 'accessory', name: '头层牛皮自动扣腰带', en: 'Calf Leather Belt', price: 480, orig: 560, img: 'belt,leather',
      rating: 4.7, sold: 1720, tags: [],
      desc: '头层牛皮带身配自动扣头，无极调节贴合腰围。哑光合金扣面低调有质感，正装休闲都能稳稳压住穿搭气场。',
      highlights: ['头层牛皮带身', '自动扣无极调节', '哑光合金扣头', '可裁剪长度'],
      specs: { 材质: '头层牛皮', 扣型: '自动扣', 宽度: '3.5cm', 颜色: '黑 / 棕' } },

    // —— 运动户外（新） ——
    { id: 47, cat: 'sport', name: 'TPE 双层防滑瑜伽垫', en: 'TPE Yoga Mat', price: 268, orig: 328, img: 'yoga,mat',
      rating: 4.8, sold: 3280, tags: ['热销'],
      desc: 'TPE 环保材质双层结构，回弹支撑性好且贴地不打滑。表面体位对齐线辅助找正，6mm 厚度护膝护腕，居家练习更安心。',
      highlights: ['TPE 环保无异味', '双层防滑底纹', '体位对齐线', '6mm 加厚护关节'],
      specs: { 材质: 'TPE', 尺寸: '183×61cm', 厚度: '6mm', 附赠: '背带 + 收纳袋' } },
    { id: 48, cat: 'sport', name: '碳板竞速跑鞋', en: 'Carbon Plate Racing Shoe', price: 1099, orig: 1299, img: 'running,shoes',
      rating: 4.9, sold: 1860, tags: ['新品'],
      desc: '全掌碳纤维推进板搭配高回弹中底，落地即推进省力提速。轻量透气鞋面贴合脚型，是路跑与竞赛的进阶之选。',
      highlights: ['全掌碳纤维板', '高回弹缓震中底', '单只仅约 210g', '竞速大底抓地'],
      specs: { 中底: '高回弹发泡 + 碳板', 鞋面: '工程网布', 重量: '约 210g（42 码）', 鞋码: '38–46' } },
    { id: 49, cat: 'sport', name: '三合一冲锋衣', en: '3-in-1 Mountain Jacket', price: 1280, img: 'jacket,outdoor',
      rating: 4.7, sold: 940, tags: ['经典'],
      desc: '防水透气外层加可拆卸抓绒内胆，一衣应对三季多变天气。压胶防水拉链与立体剪裁兼顾防护与活动自由，登山徒步皆得力。',
      highlights: ['防水透气外层', '可拆卸抓绒内胆', '压胶防水拉链', '立体剪裁不束缚'],
      specs: { 防水: '10000mm', 透气: '8000g/㎡', 结构: '外层 + 抓绒内胆', 颜色: '军绿 / 黑 / 砖红' } },
    { id: 50, cat: 'sport', name: '智能计数跳绳', en: 'Smart Jump Rope', price: 199, orig: 239, img: 'jump,rope',
      rating: 4.6, sold: 2680, tags: ['新品'],
      desc: '内置传感器精准计数并估算消耗，手柄屏幕实时显示。可换无绳球头室内静音训练，App 记录每次运动数据。',
      highlights: ['传感器精准计数', '手柄实时显示', '有绳 / 无绳两用', 'App 数据同步'],
      specs: { 模式: '计数 / 计时', 绳长: '可调节', 供电: 'USB 充电', 附赠: '无绳球头' } },
    { id: 51, cat: 'sport', name: '316 不锈钢保温运动壶', en: 'Insulated Sports Bottle', price: 159, img: 'bottle,water',
      rating: 4.7, sold: 3120, tags: ['热销'],
      desc: '316 不锈钢内胆，真空双层保温保冷十余小时。直饮弹盖单手开合，大口径方便加冰，运动健身随时补水。',
      highlights: ['316 不锈钢内胆', '保温 12h / 保冷 24h', '直饮弹盖防漏', '便携提环'],
      specs: { 容量: '750ml', 材质: '316 不锈钢', 保温: '12h 热 / 24h 冷', 颜色: '雾黑 / 砂白 / 雾蓝' } },
    { id: 52, cat: 'sport', name: '复合材质登山杖', en: 'Carbon Trekking Poles', price: 459, orig: 539, img: 'trekking,hiking',
      rating: 4.8, sold: 760, tags: [],
      desc: '碳纤维混合铝合金杖身，轻量却坚韧。外锁快调三段伸缩，EVA 软木手柄吸汗减震，长距离徒步显著减轻膝盖负担。',
      highlights: ['碳纤维混合杖身', '外锁快调三段', 'EVA 软木手柄', '附泥托雪托'],
      specs: { 材质: '碳纤维 / 铝合金', 收纳长度: '65cm', 调节: '110–130cm', 单只重量: '约 230g' } },

    // —— 酒水醇饮（新） ——
    { id: 53, cat: 'drinks', name: '单一麦芽威士忌 12 年', en: 'Single Malt Whisky 12Y', price: 588, orig: 688, img: 'whisky',
      rating: 4.9, sold: 1240, tags: ['限量'],
      desc: '雪莉桶陈酿十二年的单一麦芽，琥珀色泽诱人。入口蜂蜜与干果交织，尾韵带橡木与淡淡香料，适合静夜慢品。理性饮酒。',
      highlights: ['雪莉桶陈酿 12 年', '单一麦芽原酒', '琥珀酒体', '礼盒包装'],
      specs: { 类型: '单一麦芽威士忌', 酒精度: '40% vol', 容量: '700ml', 桶型: '雪莉桶' } },
    { id: 54, cat: 'drinks', name: '波尔多干红葡萄酒', en: 'Bordeaux Dry Red Wine', price: 328, img: 'wine,red',
      rating: 4.8, sold: 1680, tags: ['热销'],
      desc: '法国波尔多产区赤霞珠混酿，宝石红色泽深邃。黑醋栗与雪松气息交融，单宁细致顺滑，佐红肉或独酌皆宜。理性饮酒。',
      highlights: ['波尔多 AOC 产区', '赤霞珠混酿', '橡木桶陈酿', '单宁细腻'],
      specs: { 产区: '法国波尔多', 葡萄: '赤霞珠 / 梅洛', 酒精度: '13.5% vol', 容量: '750ml' } },
    { id: 55, cat: 'drinks', name: '纯米吟酿清酒', en: 'Junmai Ginjo Sake', price: 268, orig: 318, img: 'sake,japanese',
      rating: 4.7, sold: 860, tags: ['新品'],
      desc: '精米步合 60% 的纯米吟酿，米香清雅果味轻盈。口感柔和顺滑，冷饮风味更佳，佐生鲜料理相得益彰。理性饮酒。',
      highlights: ['纯米吟酿', '精米步合 60%', '冷饮风味佳', '清雅果香'],
      specs: { 类型: '纯米吟酿', 精米步合: '60%', 酒精度: '15% vol', 容量: '720ml' } },
    { id: 56, cat: 'drinks', name: '比利时风味手工精酿', en: 'Craft Belgian Ale', price: 188, img: 'beer,craft',
      rating: 4.6, sold: 1420, tags: [],
      desc: '比利时酵母发酵的手工精酿，泡沫绵密酒体醇厚。麦芽香与丁香果酯交织，风味层次丰富，四瓶组合一次尝个尽兴。理性饮酒。',
      highlights: ['比利时酵母发酵', '手工小批量酿造', '绵密泡沫', '四瓶组合装'],
      specs: { 类型: '艾尔精酿', 酒精度: '6.5% vol', 容量: '330ml×4', 风味: '麦芽 / 果酯' } },
    { id: 57, cat: 'drinks', name: '桂花米露饮品', en: 'Osmanthus Rice Drink', price: 98, img: 'drink,osmanthus',
      rating: 4.7, sold: 2360, tags: ['热销'],
      desc: '糯米发酵搭配窨制桂花，米香清甜花香萦绕。酒精度极低近似饮料，温热或冰镇皆宜，是餐桌上温柔的一味甜饮。',
      highlights: ['糯米天然发酵', '窨制桂花入味', '低酒精近饮料', '冷热皆宜'],
      specs: { 配料: '糯米 / 桂花 / 水', 酒精度: '≤0.5% vol', 容量: '300ml×6', 保质期: '冷藏 30 天' } },
    { id: 58, cat: 'drinks', name: '高山头采明前绿茶', en: 'Pre-Qingming Green Tea', price: 360, orig: 420, img: 'tea,green',
      rating: 4.8, sold: 940, tags: ['限量'],
      desc: '明前头采高山嫩芽，杀青烘焙锁住鲜爽。汤色清亮，豆香兰韵清扬，回甘绵柔，一杯春意尽在盏中。',
      highlights: ['明前头采嫩芽', '高山茶园', '清亮汤色', '独立小罐锁鲜'],
      specs: { 品类: '高山绿茶', 等级: '明前特级', 净含量: '125g', 产地: '浙江' } },
  ];

  more.forEach((p) => { p._lock = 100 + p.id; D.PRODUCTS.push(p); });
})();
