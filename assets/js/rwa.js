/* ============================================================
   rwa.js — 消费型 RWA 代币引擎
   机制：用户每笔成交，按实付金额的 rewardRate(默认30%) 价值，
   以当前代币价格折算成 RWA 代币，自动发放到用户余额。
   消费驱动增长：每笔成交小幅推高币价（需求→价格）。
   ⚠️ MVP 前端记账（localStorage）；链上化时由 exSat EVM 上的 RWA 代币
      合约 mint/transfer 给用户钱包，价格来自 AMM/预言机，结构一致便于替换。
   ============================================================ */
const RWA = (() => {
  const K = { cfg: 'aura_rwa_config', price: 'aura_rwa_price', state: 'aura_rwa_state' };
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const subs = []; const onChange = (fn) => subs.push(fn); const emit = () => subs.forEach(f => f());

  /* ---- 配置（可被后台 admin 修改）---- */
  const config = () => { const c = read(K.cfg, {}); return { rewardRate: 0.30, symbol: 'AURA', ...c }; };
  const symbol = () => config().symbol;
  const rate = () => { const r = config().rewardRate; return (typeof r === 'number' && r > 0 && r <= 1) ? r : 0.30; };

  /* ---- 价格序列（全局，市场级）---- */
  const DAY = 86400000;
  function seedHistory() {
    const now = Date.now(), days = 90;
    let p = 0.62; const hist = [];
    for (let i = days - 1; i >= 0; i--) {
      // 上行趋势 + 波动
      const drift = 0.0095, noise = (Math.random() - 0.46) * 0.05;
      p = Math.max(0.05, p * (1 + drift + noise));
      hist.push({ t: now - i * DAY, price: +p.toFixed(4) });
    }
    const obj = { history: hist, price: hist[hist.length - 1].price };
    write(K.price, obj); return obj;
  }
  function priceObj() {
    let o = read(K.price, null);
    if (!o || !o.history || !o.history.length) o = seedHistory();
    // 跨日补点，让曲线保持“活的”
    const last = o.history[o.history.length - 1];
    if (Date.now() - last.t > 20 * 3600 * 1000) {
      const noise = (Math.random() - 0.45) * 0.04;
      const np = Math.max(0.05, +(last.price * (1 + 0.008 + noise)).toFixed(4));
      o.history.push({ t: last.t + DAY, price: np });
      if (o.history.length > 240) o.history = o.history.slice(-240);
      o.price = np; write(K.price, o);
    }
    return o;
  }
  const price = () => priceObj().price;
  const history = () => priceObj().history;
  function bumpPrice(orderTotal) {
    const o = priceObj();
    const deltaPct = 0.001 + Math.min(orderTotal / 2_000_000, 0.004) + (Math.random() * 0.001); // 0.1%~0.6%
    const np = +(o.price * (1 + deltaPct)).toFixed(4);
    o.history.push({ t: Date.now(), price: np });
    if (o.history.length > 240) o.history = o.history.slice(-240);
    o.price = np; write(K.price, o); return np;
  }
  function change(period) {
    const h = history(); if (h.length < 2) return 0;
    const last = h[h.length - 1].price;
    const ref = period === 'all' ? h[0].price : h[Math.max(0, h.length - 2)].price;
    return ref ? (last - ref) / ref : 0;
  }

  /* ---- 用户持仓 / 发放 ---- */
  const sKey = (u) => `${K.state}_${u || 'guest'}`;
  const stateOf = (u) => read(sKey(u), { balance: 0, costValue: 0, rewards: [] });
  const estTokens = (amount) => (amount * rate()) / price();   // 预览：某金额可返多少代币
  const estValue = (amount) => amount * rate();                 // 预览：返币的人民币价值

  function reward(orderTotal, orderId, user) {
    const px = price();
    const value = +(orderTotal * rate()).toFixed(2);
    const tokens = +(value / px).toFixed(4);
    const s = stateOf(user);
    s.balance = +(s.balance + tokens).toFixed(4);
    s.costValue = +(s.costValue + value).toFixed(2);
    s.rewards.unshift({ orderId, value, tokens, price: px, at: Date.now() });
    write(sKey(user), s);
    bumpPrice(orderTotal);   // 消费驱动增长
    emit();
    return { tokens, value, price: px, symbol: symbol() };
  }

  function holdings(user) {
    const s = stateOf(user), px = price();
    const value = +(s.balance * px).toFixed(2);
    const cost = +s.costValue.toFixed(2);
    const pnl = +(value - cost).toFixed(2);
    const pnlPct = cost > 0 ? pnl / cost : 0;
    return { balance: s.balance, value, cost, pnl, pnlPct, price: px, symbol: symbol() };
  }
  const rewards = (user) => stateOf(user).rewards;

  return { config, setConfig: (c) => { write(K.cfg, { ...config(), ...c }); emit(); }, symbol, rate,
           price, history, change, reward, holdings, rewards, estTokens, estValue, onChange };
})();
window.RWA = RWA;
