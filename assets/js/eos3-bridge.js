/* ============================================================
   eos3-bridge.js — EOS³ Chat 小程序 ↔ 宿主钱包桥接客户端
   方法名【实测自 org.eos3chat.app】；消息信封为【约定】，
   接入前必须用官方 mini-app SDK / Bridge Playground 源码校准。
   见 docs/eos3chat-miniapp-guidelines.md
   ============================================================ */
(function (global) {
  const pending = new Map();
  let seq = 0;
  const inHost = () => !!(global.ReactNativeWebView && global.ReactNativeWebView.postMessage);

  function call(method, params) {
    return new Promise((resolve, reject) => {
      if (!inHost()) return reject(new Error('NOT_IN_EOS3CHAT'));
      const id = `aura-${++seq}`;
      pending.set(id, { resolve, reject });
      // ⚠️ 信封形态待官方确认；此处用通用 {id, method, params}
      global.ReactNativeWebView.postMessage(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (pending.has(id)) { pending.delete(id); reject(new Error('BRIDGE_TIMEOUT')); }
      }, 60000);
    });
  }

  function onMessage(ev) {
    let msg; try { msg = JSON.parse(ev.data); } catch { return; }
    const p = msg && msg.id && pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    msg.error ? p.reject(new Error((msg.error && msg.error.message) || msg.error)) : p.resolve(msg.result);
  }
  // 不同实现可能派发到 window 或 document（RNW 安卓），两处都监听
  global.addEventListener('message', onMessage);
  if (global.document) global.document.addEventListener('message', onMessage);

  global.eos3 = {
    isAvailable: inHost,
    // —— Nostr ——
    nostr: {
      getPublicKey: () => call('nostr.getPublicKey'),
      signEvent: (e) => call('nostr.signEvent', e),
      nip04Encrypt: (pubkey, plaintext) => call('nostr.nip04Encrypt', { pubkey, plaintext }),
      nip04Decrypt: (pubkey, ciphertext) => call('nostr.nip04Decrypt', { pubkey, ciphertext }),
      nip44Encrypt: (pubkey, plaintext) => call('nostr.nip44Encrypt', { pubkey, plaintext }),
      nip44Decrypt: (pubkey, ciphertext) => call('nostr.nip44Decrypt', { pubkey, ciphertext }),
    },
    // —— EVM（exSat 等 EVM 链）——
    evm: {
      getAddress: () => call('wallet.evm.getAddress'),
      getChainId: () => call('wallet.evm.getChainId'),
      signMessage: (message) => call('wallet.evm.signMessage', { message }),   // 需审批
      sendTransaction: (tx) => call('wallet.evm.sendTransaction', tx),         // 需审批；宿主自动解码已知调用
      rpc: (method, params) => call('wallet.evm.rpc', { method, params }),     // 通用 JSON-RPC 透传（只读查询）
      switchChain: (chainId) => call('wallet.evm.switchChain', { chainId }),
      addChain: (chain) => call('wallet.evm.addChain', chain),
    },
    // —— Antelope / EOS ——
    antelope: {
      getChain: () => call('wallet.antelope.getChain'),
      getAccount: () => call('wallet.antelope.getAccount'),
      getTableRows: (q) => call('wallet.antelope.getTableRows', q),
      getChainContractAddress: () => call('wallet.antelope.getChainContractAddress'),
      signTransaction: (tx) => call('wallet.antelope.signTransaction', tx),   // 需审批
      switchChain: (chainId) => call('wallet.antelope.switchChain', { chainId }),
    },
    // —— 支付高层封装：exSat EVM 链上 USDT；to/data/value 必须由后端构造下发 ——
    pay: ({ to, data, value, chainId }) =>
      call('wallet.evm.sendTransaction', { to, data, value, chainId }),
  };
})(window);
