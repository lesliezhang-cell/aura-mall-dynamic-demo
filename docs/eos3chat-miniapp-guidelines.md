# AURA 商城 × EOS³ Chat — 小程序适配准则

> **本文是 AURA 商城作为 EOS³ Chat 小程序开发的唯一基准。后续所有商城开发以此为准。**
>
> 来源：对 `app-release.aab`（包名 `org.eos3chat.app`，2026‑06 构建）的逆向分析 + `eos3chat-play-assets` 商店素材。
> 标注含义：**【实测】**= 从生产包/截图直接确证；**【约定】**= 依据行业标准 + 强证据的推断，需官方 SDK 最终确认。
> 最后更新：2026‑06‑15
>
> **决策（2026‑06‑15）**：实装等官方 mini-app SDK / Bridge Playground 源码到位再开始（用户将提供）；支付 = **exSat EVM 链上 USDT**（方案 A）。

---

## 0. TL;DR — 必须遵守的 9 条铁律

1. **商城是一个网页**，被 EOS³ Chat 的**沙箱 WebView** 加载运行。不是独立网站、不是 App、不是 RN/原生。
2. **删掉商城自带的登录/注册系统。** 用户身份 = 宿主钱包的 **Nostr 公钥 (npub)**，通过 bridge 获取，不是自己的账号体系。
3. **绝不接触私钥/助记词/口令。** 一切签名与转账都交给宿主弹窗审批。
4. **支付 = 通过 wallet bridge 发起链上转账/签名**（exSat EVM 稳定币优先），不跳浏览器、不接第三方支付 SDK。
5. **视觉走深色 + exSat 橙 `#FF9900`**，与宿主一致；高级感用"暗夜奢品"风表达，不能再用现在的米白亮色。
6. **手机竖屏单列优先**，基准宽度 ~412px，适配安全区（刘海/底部）。
7. **不弹 cookie/隐私同意条、不接广告/分析/追踪 SDK** —— 宿主主打隐私，带这些会被拒。
8. **价格、库存、订单、支付校验必须在后端**，前端不可信；金额与收款地址由后端下发。
9. **检测运行环境**：无 bridge（不在宿主内）时优雅降级，不能白屏崩溃。

---

## 1. 宿主 App 是什么（研究结论）

**EOS³ Chat = exSat 生态的"超级 App"**，集四大能力于一身：【实测】

| 能力 | 说明 |
|---|---|
| 🗨️ 加密聊天 | 基于 **Nostr** 协议，端到端加密（NIP‑44），消息走公共中继，媒体走 Blossom 服务器 |
| 👛 自托管多链钱包 | 一套本地密钥派生 Nostr / EOS(Antelope) / EVM 三套身份；无账号、无手机、无邮箱 |
| 📈 exSat Bank 永续合约 | 杠杆/逐仓/保证金/清算等交易功能（`app.exsatbank.com`） |
| 🧩 小程序容器 | Apps 标签页，沙箱 WebView 运行第三方 mini‑app / dapp，**商城就落在这里** |

**技术指纹**【实测】
- 包名 `org.eos3chat.app`；深链协议 `eos3chat://`（含 `eos3chat://miniapp/...`）。
- 技术栈：**React Native + Expo（Hermes 引擎）**；WebView = `react-native-webview`。
- 权限：相机（扫码）、生物识别、相册、录音；无定位、无通讯录。
- 多链 RPC（确证存在）：
  - **exSat EVM**：`evm.exsat.network`（主网）/ `evm-tst3.exsat.network`、`chain-tst3.exactsat.io`（测试网）/ 浏览器 `scan.exsat.network`
  - **Antelope 家族**（Greymass 节点）：EOS `eos.greymass.com`、WAX、Proton/XPR、Telos、Libre、FIO、Jungle4（测试）
  - **其它 EVM**：Optimism、Polygon
  - **Nostr**：用户自选中继；媒体 `blossom.band` / `blossom.primal.net`

**身份模型**【实测，见钱包截图】
- 主身份 = **Nostr `npub`**（如 `npub1pd2luht4q…`，"Your Nostr identity"，可分享二维码）。
- **EOS Account**：有 EOS 公钥（Antelope 格式 `EOS…`），但**账户名需单独创建注册**（默认未绑定，余额可能为空）。
- **EVM Address**：标准 `0x…` 地址。
- 三者均由本地密钥派生；创建时设 **口令 + 防钓鱼词**（每次解锁显示，防假界面）。

**设计语言**【实测，见截图】
- 纯深色背景（近黑），深灰卡片，白色主文字 + 灰色次级文字。
- 唯一强调色 = **exSat 橙 `#FF9900`**（主按钮、激活态、高亮）。
- 大圆角卡片，药丸/圆角按钮，粗体无衬线标题。
- 底部 4 标签：**Chats / Apps / Wallet / Settings**（激活态橙色）。
- 截图分辨率 412×820 —— 即手机竖屏宽度的 WebView。

**小程序容器现状**【实测】
- Apps 页：顶部"搜索 apps"框 + RECOMMENDED 列表；当前仅一个演示 **"Bridge Playground — Sandboxed — Try every wallet bridge call in a sandboxed mini-app"**；提示 *"A curated mini-app registry is coming soon."*
- 容器内部线索：`MiniAppHostScreen`（宿主屏）、`publishMiniApp` / `_publishMiniAppExternalScreen`（发布流程）、`_fetchMiniAppDemo`、`originWhitelist`/allowlist（来源白名单）、"Mini-app published."。
- 结论：mini‑app = **外部 URL 的网页**，加载进**沙箱 WebView**；有"发布"流程登记到 registry；签名/交易由宿主**弹原生审批**后执行。

---

## 2. 集成契约 — Wallet Bridge

### 2.1 通信机制【实测】
- 宿主用 react-native-webview 的 **`injectedJavaScriptBeforeContentLoaded`** 在页面加载前注入 provider 到 `window`。
- **小程序 → 宿主**：`window.ReactNativeWebView.postMessage(JSON.stringify({...}))`
- **宿主 → 小程序**：宿主注入 JS 派发消息，小程序用 `window.addEventListener('message', ...)` 接收。
- 任何**签名 / 交易**请求，宿主都会**弹出原生审批界面**，用户明确同意后才执行（隐私政策明文承诺）。

### 2.2 方法注册表【方法名实测，命名空间实测】
逆向确证存在以下 bridge 方法（按链分命名空间）：

**Nostr（NIP‑07 风格）**
- `nostr.getPublicKey()` → 返回用户 npub（hex/npub）
- `nostr.signEvent(event)` → 签名 Nostr 事件
- `nostr.nip04Encrypt / nip04Decrypt`、`nostr.nip44Encrypt / nip44Decrypt` → 加解密

**Antelope / EOS（`wallet.antelope.*`）**
- `getChain`、`getAccount`、`getTableRows`（读链上表）、`getChainContractAddress`、`signTransaction`（发交易/需审批）、`switchChain`（切链）

**EVM（`wallet.evm.*`，内部基于 viem）**
- `getAddress`、`getChainId`、`signMessage`（需审批）、`sendTransaction`（需审批；**自动解码 ERC‑20 等已知调用，未知 selector 标红 HIGH RISK**）
- `rpc`（**通用 EVM JSON‑RPC 透传**，可做 `eth_call`/`balanceOf` 等只读查询）、`addChain`、`switchChain`
- 底层支持 ERC‑4337（账户抽象）与 EIP‑155 链；多链调用须带 chainId。

### 2.3 调用约定【命名空间已实测确认；仅消息信封待 Demo 校准】
- **命名空间已确认**（App 内 Bridge Playground Demo 截图 + 包内字符串双重佐证）：统一为 `wallet.evm.*` / `wallet.antelope.*` / `nostr.*` 三组；**不是**裸 `window.ethereum`/`window.nostr`（早期推断已作废）。
- 签名/发交易类（`signMessage` / `sendTransaction` / `signTransaction` / `signEvent`）一律触发**宿主原生审批弹窗**，用户确认后才执行；`sendTransaction` 会解码已知调用、未知 selector 标红高风险。
- ⏳ **唯一未知 = 消息信封**：`postMessage` 请求/响应的确切 JSON 形态与注入全局名。包内为混淆代码、截图只给方法名，给不出线格式。
- **取得方式（任一即可定稿）**：① App 内 Bridge Playground 点任一按钮后**截图底部输出日志**（含 request/response JSON）；② Demo 小程序网页源码 / 官方 SDK。
- 客户端 `assets/js/eos3-bridge.js`（见 §7）已按 `postMessage` + `message` 事件 + 请求 id 关联写好、方法名已对齐确认值；**信封一到即可一次性定稿**。

---

## 3. 身份与支付

### 3.1 身份（替代自建登录）
```
启动 → 检测 bridge → const pubkey = await eos3.nostr.getPublicKey()
     → 以 npub 作为唯一用户 ID（购物车/订单/收藏均以 npub 为键）
     → 显示名/头像：取 Nostr profile(kind:0) 或让用户在商城内填昵称（后端以 npub 存）
```
- **不做**：注册、密码、找回、第三方 OAuth、短信/邮箱验证码。
- 订单与用户数据在后端以 `npub` 关联；前端只缓存非敏感展示数据。

### 3.2 支付（关键设计决策，三选一/可组合）
| 方案 | 做法 | 适用 |
|---|---|---|
| **A. 链上稳定币** | 后端下发收款地址 + 金额（USDT on **exSat EVM**）→ `eth_sendTransaction` 让钱包签名转账 → 后端监听到账 → 发货 | ✅ **已选定（2026‑06‑15）** |
| **B. Antelope 代币** | `wallet.antelope.transact` 转 token（如 EOS/USDT@Antelope） | 走 Antelope 侧资产时 |
| **C. 官方商户 Pay / exSat Card / 礼品卡** | 若 exSat 提供商户收款或 Card 余额扣款 API 则优先（**需官方确认**） | 体验最佳，待确认 |

**支付铁律**
- 金额、收款地址、订单号**由后端生成并校验**，前端传入的一律不可信。
- 后端做**链上对账**（确认数 + 金额 + 收款地址 + memo/订单号）后才置"已支付"。
- 支付在 bridge 审批弹窗内完成，**绝不跳外部浏览器/外链**。

---

## 4. 开发准则（硬性 MUST / MUST NOT）

**MUST**
- 纯 Web 静态站（原生或任意可编译为静态的框架）；手机竖屏优先；安全区适配（`env(safe-area-inset-*)`）。
- **手机端兼容性（⭐用户重点要求）**：触控目标 ≥44px、不依赖 hover/鼠标态、`viewport-fit=cover`、处理 `-webkit-tap-highlight` 与惯性滚动、字体随系统缩放可读；**务必在安卓端 react-native-webview 内实测**（不只桌面 Chrome）；首屏与图片轻量化/懒加载，留意 WebView 内存与 GPU 限制。
- 深色主题 + `#FF9900` 主色，视觉与宿主统一（tokens 见 §6）。
- 通过 bridge 取身份、发支付；敏感操作一律走宿主审批。
- 全站 HTTPS；收紧 CSP；mini‑app 由 URL 加载，需登记进 registry / 命中 originWhitelist。
- **环境探测**：`if (!window.ReactNativeWebView) {降级为 Web 预览 / 提示"请在 EOS³ Chat 内打开"}`。
- 中英双语 i18n。
- 性能：首屏轻量、懒加载图片、尊重沙箱内存限制。

**MUST NOT**
- ❌ 自有登录 / 注册 / 找回密码 / 第三方 OAuth。
- ❌ cookie/隐私同意横幅、广告位、分析/追踪/指纹 SDK（会被审核拒、违背宿主隐私定位）。
- ❌ 存储或索取私钥 / 助记词 / 钱包口令。
- ❌ 跳浏览器或外链完成支付。
- ❌ 依赖 `localStorage` 长期持久（沙箱可能清理）—— 关键状态放后端。
- ❌ 在前端硬编码价格/库存做真实交易。

---

## 5. 现有 AURA 商城改造清单（从亮色登录版 → 暗色小程序版）

- [ ] **删身份**：`store.js` 移除 `register/login/logout/users/session/hash`；改为 `eos3-bridge` 取 npub。
- [ ] **删登录 UI**：移除 `index.html` 的 `#authModal` 登录注册弹窗；header 用户区改为显示 npub 头像/昵称。
- [ ] **改结算**：`checkout()` 从"未登录拦截"改为"调支付 bridge → 后端对账 → 下单"。
- [ ] **换主题**：CSS 设计系统由暖白米色 → **深色 + 橙**（保留"高级质感"，走 dark‑luxury；tokens 见 §6）。
- [ ] **改布局**：桌面多列 → 手机竖屏单列优先；导航适配（无顶部横向 nav，用分类页/搜索/底部）。
- [ ] **加 bridge**：引入 `assets/js/eos3-bridge.js` + 环境探测 + 降级态。
- [ ] **接后端**：商品/库存/订单/支付校验上后端（建议 **Cloudflare Pages Functions + D1**，契合既有 CF 习惯）。
- [ ] **图片合规**：当前 LoremFlickr/Picsum 外链可能被沙箱 CSP 拦 —— 评估**自托管商品图**或把图床域名加进 allowlist。
- [ ] **写 manifest**：mini‑app 清单（名称/图标/入口 URL/所需权限），准备走"Publish a mini-app"进 registry。

> 注：现有 MVP 的 UI 框架、商品数据结构、购物车/详情交互**大部分可复用**，主要是"换皮（暗色）+ 拔掉自建账户 + 接 bridge 支付 + 后端化"。

---

## 6. 设计 Tokens（与宿主对齐的暗色奢品）

```css
:root{
  --bg:#0b0b0d;            /* 近黑背景，与宿主一致 */
  --surface:#16161a;       /* 卡片 */
  --surface-2:#1f1f25;
  --ink:#f4f3f1;           /* 主文字 */
  --ink-2:#a8a5a0;         /* 次级 */
  --line:#2a2a31;
  --brand:#FF9900;         /* exSat 橙 = 主操作色（与宿主统一）*/
  --brand-press:#e88900;
  --gold:#c9a96a;          /* AURA 保留的奢品金，做次级点缀 */
  --radius:16px;           /* 宿主用大圆角 */
}
```
- **主操作（加购/结算/确认）用橙色**，与宿主按钮一致；**奢品金**仅做点缀（价格/勋章/分隔），维持 AURA 调性。
- 标题粗体无衬线；正文行距宽松；卡片大圆角 + 轻微高光边。

---

## 7. 附录：`eos3-bridge.js` 参考客户端（🔴 待官方 SDK 对齐信封）

```js
// PENDING：方法名【实测】，消息信封字段为【约定】，接入前用官方 SDK 校准。
(function (global) {
  const pending = new Map();
  let seq = 0;
  const inHost = () => !!(global.ReactNativeWebView && global.ReactNativeWebView.postMessage);

  function call(method, params) {
    return new Promise((resolve, reject) => {
      if (!inHost()) return reject(new Error('NOT_IN_EOS3CHAT')); // 降级用
      const id = `aura-${++seq}`;
      pending.set(id, { resolve, reject });
      // ⚠️ 信封形态待官方确认；此处用通用 {id,method,params}
      global.ReactNativeWebView.postMessage(JSON.stringify({ id, method, params }));
      setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(new Error('BRIDGE_TIMEOUT')); } }, 60000);
    });
  }
  function onMessage(ev) {
    let msg; try { msg = JSON.parse(ev.data); } catch { return; }
    const p = msg && msg.id && pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    msg.error ? p.reject(new Error(msg.error.message || msg.error)) : p.resolve(msg.result);
  }
  global.addEventListener('message', onMessage);       // 部分实现派发到 window
  global.document.addEventListener('message', onMessage); // 部分实现派发到 document(RNW 安卓)

  global.eos3 = {
    isAvailable: inHost,
    nostr: {
      getPublicKey: () => call('nostr.getPublicKey'),
      signEvent: (e) => call('nostr.signEvent', e),
      nip44Encrypt: (pk, t) => call('nostr.nip44Encrypt', { pubkey: pk, plaintext: t }),
      nip44Decrypt: (pk, c) => call('nostr.nip44Decrypt', { pubkey: pk, ciphertext: c }),
    },
    evm: { request: (req) => call('evm.request', req) },          // EIP-1193: {method, params}
    antelope: {
      transact: (tx, opts) => call('wallet.antelope.transact', { tx, opts }),
      getTableRows: (q) => call('wallet.antelope.getTableRows', q),
    },
    // 支付高层封装（最终按选定方案实现）
    pay: ({ chain, to, token, amount, orderId }) =>
      call('evm.request', { method: 'eth_sendTransaction', params: [{ /* 由后端构造 */ }] }),
  };
})(window);
```

---

## 8. 待确认事项（需要你 / 官方提供 —— 决定能否进入实装）

1. ⏳ **官方 mini‑app SDK 或 Bridge Playground 网页源码** —— 最关键，定 bridge 信封与全局名。**【用户将提供；在此之前实装暂停 — 2026‑06‑15 决策】**
2. **mini‑app manifest 规范** + 如何进 registry / "Publish a mini-app" 的具体流程与审核要求。
3. ✅ **支付已定**：exSat EVM 链上 USDT（方案 A）。（若官方后续提供商户 Pay / exSat Card 扣款 API，可再升级体验。）
4. **沙箱限制**：CSP / originWhitelist 允许的域、是否允许外链图床、存储与网络限制。
5. **结算链与币种**：默认走 exSat EVM 上哪种稳定币？测试网先行还是直连主网？
