/* ============================================================
   AURA · 状态层（eos3chat 小程序版）
   身份来自宿主钱包（Nostr npub，经 eos3-bridge 获取），无自建账户。
   购物车 / 收藏 / 订单 localStorage 持久化 + 订阅通知。
   ⚠️ localStorage 在沙箱内可能被清理，关键数据应以后端为准。
   ============================================================ */

const Store = (() => {
  const K = { id: 'aura_identity', cart: 'aura_cart', wish: 'aura_wish', orders: 'aura_orders', nick: 'aura_nick' };
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  const subs = {};
  const on = (evt, fn) => { (subs[evt] = subs[evt] || []).push(fn); };
  const emit = (evt, data) => { (subs[evt] || []).forEach(fn => fn(data)); };

  /* ---- 身份（npub）---- */
  let identity = read(K.id, null);          // { npub, name? }
  const currentUser = () => identity;
  const shortNpub = (npub) => npub ? (npub.length > 16 ? `${npub.slice(0, 10)}…${npub.slice(-6)}` : npub) : '';

  const setIdentity = (npub, name) => {
    const nicks = read(K.nick, {});
    const display = name || nicks[npub] || shortNpub(npub);
    const had = identity && identity.npub;
    identity = { npub, name: display };
    write(K.id, identity);
    // 游客购物车并入账户购物车
    if (!had) {
      const guest = read(`${K.cart}_guest`, []);
      if (guest.length) {
        const mine = read(cartKey(), []);
        guest.forEach(g => { const l = mine.find(x => x.id === g.id); l ? (l.qty += g.qty) : mine.push(g); });
        write(cartKey(), mine);
        localStorage.removeItem(`${K.cart}_guest`);
      }
    }
    emit('identity', identity); emit('cart', cart());
  };
  const setNickname = (name) => {
    if (!identity) return;
    const nicks = read(K.nick, {}); nicks[identity.npub] = name; write(K.nick, nicks);
    identity.name = name; write(K.id, identity); emit('identity', identity);
  };
  const clearIdentity = () => { identity = null; localStorage.removeItem(K.id); emit('identity', null); emit('cart', cart()); };

  /* ---- 购物车（按 npub 或游客隔离）---- */
  const cartKey = () => `${K.cart}_${identity ? identity.npub : 'guest'}`;
  const cart = () => read(cartKey(), []);
  const saveCart = (c) => { write(cartKey(), c); emit('cart', c); };
  const addToCart = (id, qty = 1) => {
    const c = cart(); const line = c.find(l => l.id === id);
    line ? (line.qty += qty) : c.push({ id, qty }); saveCart(c);
  };
  const setQty = (id, qty) => {
    let c = cart();
    if (qty <= 0) c = c.filter(l => l.id !== id);
    else { const l = c.find(x => x.id === id); if (l) l.qty = qty; }
    saveCart(c);
  };
  const removeFromCart = (id) => saveCart(cart().filter(l => l.id !== id));
  const clearCart = () => saveCart([]);
  const cartCount = () => cart().reduce((s, l) => s + l.qty, 0);
  const cartItems = () => {
    const map = Object.fromEntries(window.AURA_DATA.PRODUCTS.map(p => [p.id, p]));
    return cart().map(l => ({ ...map[l.id], qty: l.qty })).filter(x => x.id != null);
  };
  const cartTotal = () => cartItems().reduce((s, p) => s + p.price * p.qty, 0);

  /* ---- 收藏 ---- */
  const wish = () => new Set(read(K.wish, []));
  const toggleWish = (id) => { const w = wish(); w.has(id) ? w.delete(id) : w.add(id); write(K.wish, [...w]); emit('wish', w); return w.has(id); };
  const inWish = (id) => wish().has(id);
  const wishCount = () => wish().size;

  /* ---- 订单 ---- */
  const placeOrder = (extra = {}) => {
    const items = cartItems(); if (!items.length) return null;
    const orders = read(K.orders, []);
    const order = { id: 'A' + Date.now().toString().slice(-8), items, total: cartTotal(), at: Date.now(), user: identity ? identity.npub : 'guest', ...extra };
    orders.unshift(order); write(K.orders, orders); clearCart();
    return order;
  };
  const myOrders = () => read(K.orders, []).filter(o => o.user === (identity ? identity.npub : 'guest'));

  return {
    on, currentUser, setIdentity, setNickname, clearIdentity, shortNpub,
    addToCart, setQty, removeFromCart, clearCart, cartCount, cartItems, cartTotal, cart,
    toggleWish, inWish, wishCount, wish, placeOrder, myOrders,
  };
})();

window.Store = Store;

/* 合并后台上架的商品（admin.html 写入 localStorage 'aura_admin_products'）到目录 */
(function mergeAdminProducts() {
  try {
    const admin = JSON.parse(localStorage.getItem('aura_admin_products')) || [];
    if (!Array.isArray(admin) || !window.AURA_DATA) return;
    const have = new Set(window.AURA_DATA.PRODUCTS.map(p => p.id));
    admin.forEach(p => {
      if (p && p.id != null && !have.has(p.id)) {
        if (p._lock == null) p._lock = 100 + p.id;
        window.AURA_DATA.PRODUCTS.push(p);
      }
    });
  } catch (e) { /* ignore */ }
})();
