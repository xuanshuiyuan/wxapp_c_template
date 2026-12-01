---
name: rule-project-structure
description: 在本项目（uni-app + Vue3 + uview-plus 多端脚手架）新增任何文件、不确定某个变量/函数/常量/组件该放哪个目录、要判断代码归属层、或评审别人的分层是否跑偏时使用。给出每个目录的职责、依赖方向、页面层禁止清单、"想做 X 就改哪几个文件"落点速查，以及本次任务该继续读哪个 rule-skill；也覆盖跨语言 controller/service/repository 分层与「业务逻辑不落 controller/component」的通用约束。
---

# rule-project-structure

> **本文件的「硬性禁令」与下方正文同等权威**：原 `rules/scaffold-musts.md` §1 §2 与架构总纲已迁入本文件（全项目唯一一份，不再单独维护 rules）；冲突时以禁令小节 + 代码为准。其它主题的禁令在对应 rule-skill 的「硬性禁令」小节，查表见 `.claude/project-meta/skills-index.md`。

> **路径口径**（2026-09-20 起工程为 uni-app CLI + `src/` 结构）：本文件里**不带前缀的模块路径一律相对 `src/`**（`pages/` 即 `src/pages/`，`@/` 别名 = `src/`，配在 `jsconfig.json`，只为编辑器跳转/补全服务）；仓库根只放构建链文件（`package.json` `vite.config.js` `index.html` `.env*` `jsconfig.json` `README.md` `dist/`）。架构说明在 `.claude/project-meta/architecture.md`；`docs/`（设计稿、`uview-plus-components.md` 若本机生成）与 `.claude/` 在仓库根，引用时不加 `src/` 前缀。

本项目的**唯一分层真相**：四层结构，依赖只能向下。基础设施只有一套写法；主包页以 `src/pages` 为准（当前 `home/mine/login` 三页，2 tab + 登录），分包有 `packages/demo`（create/webview）与 `packages/showcase`（组件参考页），**demo 模块就是全链路参考实现**——要照抄就抄现役页（请求 / 登录 / 弹窗 / toast 看 `pages/login/index.vue`、`pages/home/index.vue`），新页按 `rule-add-page` 内置骨架现写。

## 先看这张：任务 → 该读哪个 skill

| 你要做的事 | 主 skill | 顺带要读 |
|---|---|---|
| 加一个页面（列表/表单/详情） | `rule-add-page` | `rule-api-request` `rule-ui-components` `rule-style-css` |
| 加/改一个接口方法，处理请求错误 | `rule-api-request` | `rule-page-services`（loading/提示） |
| 涉及登录、用户信息、登录拦截 | `rule-auth-state` | `rule-page-services` |
| 写 UI、挑组件、封装公共组件 | `rule-ui-components` | `rule-style-css` |
| 写样式、改主色、加间距档位 | `rule-style-css` | `rule-ui-components` |
| 弹提示/确认框、跳转返回、loading | `rule-page-services` | — |
| 区分端、H5 接口不通、安全区适配 | `rule-multiplatform` | `rule-style-css` |

## 每个目录干什么（判据，不是背名字）

| 目录 | 职责判据 | 典型内容 |
|---|---|---|
| `pages/` `packages/` | **只有「调接口 + 渲染 + 反馈」**，删掉它不影响别处复用 | 主包 `pages/<模块>/index.vue`（当前 3 页：home/mine/login）＋ 分包 `packages/demo/{create,webview}`、`packages/showcase` |
| `composables/` | 把**一个能力**封成 hook，含加载/错误/空态三态 | `useList` `useModal` `usePullRefresh` `useKeyboardOffset` |
| `api/` | **业务域名词 → HTTP**，一个域一个文件，URL 只引 `config/endpoints.js` 常量 | `demo.js`；新业务照此新增 `api/<域>.js` |
| `services/` | 所有**有副作用**的能力；**端差异只允许出现在这一层（＋ `config/env.js`）** | `http/` `session` `storage` `toast` `route` `platform` `guards`（全局业务码守卫，`main.js` 副作用 import）、`location`（跨端定位 gcj02＋会话缓存＋单飞） |
| `store/` | **跨页响应式状态**（零依赖 reactive，不上 Vuex/Pinia） | `user` `modal` `loading` `toast` `demo` |
| `config/` | 环境/常量/字典/JS 侧色值/接口登记表，**无逻辑无副作用** | `env` `app` `dict` `theme` `endpoints`；业务字典按域拆 `config/dict/<域>.js` 后汇总 |
| `utils/` | **纯函数**：不 import services、不碰 uni API、不发请求 | `qs` `date` `oss` `text` `number` `url` |
| `components/` | **通用**组件：easycom 自动注册，目录名=文件名=标签名；只放跨页 `app-*`（UI Kit / App Shell 两类，完整清单与 props 见 `project-meta/ui-kit.md`） | 38 个：UI Kit 30（icon/chevron/section/button/icon-button/footer-bar/search/input/form-row/form-picker/slider/switch/option-list/filter-chips/filter-sheet/entry-grid/result-row/list-row/field-editor/field-text/field-options/field-datetime/field-upload/chat-composer/seg-tabs/skeleton/option-sheet/chip-group/field-block/result-head）＋ App Shell 8（hud-page/navbar/tabbar/modal/toast/loading/refresher/list-state） |
| `pages/<page>/components/` | **页面专用**组件：不在 easycom 扫描域，页面显式 import；第二个页面要用时再提升到 `components/`（分包页同理：`packages/<模块>/<页>/components/`） | 模板暂无页面专用组件；新建时按此目录形态 |
| `common/css/` | 全局样式三层：`theme.scss`(token 真源) `base.scss`(原子类) `main.css`(ColorUI) | 见 `rule-style-css` |
| `styles/` | 版式块 `scaffold.scss`（`.card` `.list-item` `.hud-page*` `.hud-frame/.hud-panel` `.pill` `.badge` `.kv` `.tip` `.state` `.more` `.qic` `.arrow-link` …） | 见 `rule-style-css` |
| `static/` | 图片等资源；**tabBar 图标在 `static/tabbar/`** | `tabbar/`（2 组 4 张）、`loading.png` |
| `uni_modules/` | 三方模块，**只放 `uview-plus`，不改它的源码** | — |

**归类拿不准时的三问**：① 有没有副作用（请求/存储/uni API/UI）？有 → `services/`。② 是不是纯计算？是 → `utils/`。③ 是不是只在某一页用？是 → 就写在该页 `<script setup>` 里，别急着抽。

**UI Kit 与 App Shell 的边界（2026-12 组件化定版）**
- **UI Kit**：`app-icon/chevron/section/button/icon-button/footer-bar/search/option-list/filter-chips/filter-sheet/entry-grid/result-row/list-row/form-row/form-picker/input/slider/switch/chat-composer/field-*/seg-tabs/skeleton/option-sheet`（全清单以 `ui-kit.md` 为准）。只依赖 vue + 其它 UI Kit 组件（图标统一走 `app-icon`），**零 `api/`、`services/`、`store/`、`config/`、`composables/` 依赖**（登记例外见下），样式一组 CSS 变量，可整体搬到另一个 uni-app 项目。
- **App Shell**：`app-hud-page/navbar/tabbar/modal/toast/loading/refresher/list-state`。允许依赖 `services/`（route/platform/toast）、`store/` 与页面壳约定；只收敛本项目重复结构，不追求跨项目移植。
- 例外：`app-option-sheet` 仍依赖 `u-popup`（已标注）；`app-icon` 是唯一直接碰 uview 的适配层；`app-skeleton` 包装 `u-skeleton`；`app-slider` import `config/theme.js`（原生 slider 色 prop 只收字符串，2026-12-01 登记）；`app-list-state` 渲染委托 uview `u-empty/u-loadmore/u-loading-icon`。
- 完整验收清单、样式契约与组件依赖见 `.claude/project-meta/ui-kit.md`；新组件必须同时登记该文件与 `rule-ui-components`，并在 `packages/showcase` 有示例。

## 依赖方向

```
页面层 → composables → api → services → config / utils
                     ↘ store ↗
```

- 禁止反向（`services` 不 import `api`）、禁止同级互相 import 成环。
- **端差异只经 `services/platform.js` 暴露的能力标志消费**（`isMP/isH5/isApp`、`getLayout()`、`canScan/canInlineScan/SCAN_MODE`）；页面与业务组件不自己判端、不写条件编译。
- 唯一的环 `http ↔ session` 用「注册处理器」打破：`session.js` 末尾 `registerAuthHandler(relogin)`，`main.js` 副作用 import 它。**别去动这条线**，详见 `rule-auth-state`。
- `guards.js`（全局业务码守卫）沿用同一条注册路子：机制在 `services/http/guard.js`，`services/guards.js` 登记动作，`main.js` 第二条副作用 import 它——删掉后那些码只会当普通业务错误提示，同样**静默失效**。
- 接口 URL 统一登记在 `config/endpoints.js`（全项目唯一登记表）—— config 在最底层，`services/session` 与 `api/` 都向下引它，不会形成 `api → http → session → api` 环。

## 页面层禁止清单（全项目唯一一份，10 条）

写页面时逐条对照，每条都可被一次 grep 证伪；正解在括号里，展开写法见对应 skill：

- ❌ `uni.request` 与裸接口路径 → `api/<domain>.js` + `curl`（`rule-api-request`）。
- ❌ `uni.navigateTo` / `redirectTo` / `switchTab` / `reLaunch` 与裸路径字符串 → `route.*`（`services/route.js`，见 `rule-page-services`）。
- ❌ `uni.showModal` / `uni.showToast` → `useModal` 的 `alert/confirm/settle` 或 `toast()`（`rule-page-services`）。
- ❌ `uni.showLoading` / `uni.hideLoading` → 请求传 `{ loading: true }`，非请求耗时用 `withLoading()`（`rule-page-services`）。
- ❌ `uni.setStorageSync` / `getStorageSync` → `services/storage.js`（key 由 `storageKey()` 统一加前缀，见 `rule-auth-state`）。
- ❌ `#ifdef` / `#ifndef` → `services/platform.js` 的 `isMP/isH5/isApp/getLayout()` 与能力标志（`rule-multiplatform`）；页面与业务组件一律不许写（现码页面层与 `components/` 实测零条件编译）。
- ❌ 裸色值、随手字号、随手间距 → Design Token（`rule-style-css`）。
- ❌ 字面量业务枚举（如 `item.status === 1`）→ 先进 `config/dict.js` 定义常量再引用。
- ❌ `this.$api` 之类全局属性挂载 → 一律显式 import（`main.js` 刻意不做全局挂载，为了让跳转与补全可用）。
- ❌ 手写 `v-if/v-else` 铺满「加载/空/失败/到底」四态 → `<app-list-state>` 直传 `useList` 状态（`rule-add-page`）。

## 常见改动落点速查

| 想做的事 | 改哪里 |
|---|---|
| 加一个接口方法 | `api/<domain>.js` 加方法；新域再去 `api/index.js` 加一行 `export` |
| 加一个页面 | 按 `rule-add-page` 的内置骨架**现写** `pages/<模块>/index.vue`（骨架与当前 `useList` 签名一致）＋ `pages.json` 注册；列表四态照 `pages/home/index.vue` 里 `<app-list-state>` 的真实用法 |
| 按模块分包 | 建 `packages/<模块>/<页>/index.vue`（分包页统一带 `/index` 目录形态）＋ `pages.json` 的 `subPackages`；现有 `packages/demo` 两页 |
| 换后端分页字段名 | `useList` 的 `pageNumKey` / `pageSizeKey`（默认已是 `page` / `page_size`，与现契约吻合，通常不用传），**不要改 useList 源码** |
| 后端返回结构不同 | `useList` 传自定义 `pick` |
| 加业务枚举/码值 | `config/dict.js`（页面里不写字面量数字） |
| 换环境 | 改仓库根 `.env.[mode]`（`development` / `production`）——`config/env.js` **只读 `import.meta.env`，不再有 `ENV` 开关行**；本机临时改地址/密钥写 `.env.*.local`（含 `VITE_API_KEY`，`.gitignore` 已忽略、禁止提交） |
| 改完怎么验（每批必跑） | `npm run verify:mp-weixin` ＋ `npm run verify:h5`（= `uni build --mode development`，dev 环境 host/密钥才可用）；`dev:*` 是 watch 开发、`build:*` 仅发布，不用作验证入口 |
| 改主色 | `common/css/theme.scss` + 同步 `config/theme.js`（两处一起） |
| 加一档间距/字号 | `theme.scss` 加变量 → `base.scss` 的 `$spacing-steps` 加值 |
| 加一个通用组件 | `components/<name>/<name>.vue`（见 `rule-ui-components`） |
| 加一个页面专用组件 | `pages/<page>/components/<name>/<name>.vue`（分包页为 `packages/<模块>/<页>/components/`）＋ 页面显式 import（不进 easycom）；现码两种形态都有：目录式与平铺单文件式 |
| 加/换一个 tab 页（tabBar **已启用**：2 tab，可见栏 `app-tabbar` 自绘、`custom: true`） | `pages.json` 的 `tabBar.list` 加项（custom 下 PNG 图标可选，现仅 home/mine 带图；可见栏图标由 `app-tabbar` 走 `app-icon`）→ 同步 `services/route.js` 的 `TAB_PAGES`（漏同步则 `route.to` 不会自动走 `switchTab`）→ `app-tabbar` 的 `items` 默认列表（default 工厂内联）加项 |
| 加跨页响应式状态 | 建 `store/<name>.js` + 在 `store/index.js` re-export |

## 本文件独有的补充

- ℹ️ **现状**：仓库不带 `.backup/` 模板页；需要表单/详情/上传写法时按 `rule-add-page` 的骨架现写，参考 `packages/demo/create`。
- ℹ️ **忘了某个基础设施怎么调就翻现役页**：登录 + 弹窗 + toast + 路由看 `pages/login/index.vue`；列表分页、`<app-list-state>`、`<app-refresher>`＋`scroll-view` 下拉、`app-modal`、分包跳转看 `pages/home/index.vue`；表单与 web-view 看 `packages/demo/*`。
- 🔧 **改完怎么验**：每批改动跑 `npm run verify:mp-weixin` ＋ `npm run verify:h5`（即 `uni build --mode development`，走 `.env.development`，host = 本地后端 `localhost:15000`，可与真接口联调）；`dev:*` 是 watch 开发（真机测试包来自其 `dist/dev/`），`build:*` 走 production 模式仅发布用，两者都不作验证入口。签名密钥 `VITE_API_KEY` 只写在 `.env.*.local`（不提交），换机器要先补该文件。**HBuilderX 不再作为编译入口**，工程也不允许「无构建链」口径。
- 为什么 `http ↔ session` 要绕一圈注册处理器：`api → http → 需重登 → session → 需 http` 会成环，用「注册 + `main.js` 副作用 import」打开；代价是删掉那行 import 会**静默失去自动重登且不报错**（详见 `.claude/project-meta/architecture.md`）。
- 归类三问怎么用：先看有没有副作用（有 → `services/`），再看是不是纯计算（是 → `utils/`），最后看是否只在一页用（是 → 就地写，别抽）。三问都不满足的多半是 `composables/` 的料。

## 硬性禁令（MUST / MUST NOT）

> 历史规则已并入本文件，**本节是唯一权威**；收录标准：不看代码即可判定 + 违反代价大 + 换项目仍成立。

### 分层与归位
- 依赖只能单向向下：`pages|packages → composables → api → services → config|utils`；禁止反向调用、跨层调用、同级互相 import 成环。
- 归属用三问判定：有副作用（请求/存储/uni API/UI）→ `services/`；纯计算 → `utils/`；只在一页用 → 写在该页，不抽。
- 业务逻辑禁止写在 page 与 component 里；流程编排归 `composables/`，数据与副作用归 `services/`。
- 端差异只允许出现在 `services/` 与 `config/env.js`；`#ifdef` / `#ifndef` 只允许两个位置：`services/platform.js`、`config/env.js`——**页面与业务组件一律不许写**。
- 接口 URL 只写在 `config/endpoints.js`（2026-09-20 用户定：全项目路径集中一个文件，方便查看与修改）；`api/<domain>.js` 只放方法并引用常量（原因见 ARCHITECTURE §2）。
- 新增跨页响应式状态：建 `store/<name>.js` 并在 `store/index.js` re-export；禁止在组件里各自存一份全局态。
- **被两个以上分包用到的控件，必须提到主包 `components/app-*`**（easycom 自动注册、任何分包都能写标签）：**分包之间禁止互引**，这是唯一出路——别在第二个分包里再抄一份。先例 = `app-form-row` / `app-option-sheet` 由分包页内提升到主包，提完原目录那份已删、**不留两份**。
- **大体积纯数据表可以下放分包**（对「数据归 `config/`」的一处**明示例外**）：只有某个分包消费、且体量可观的静态数据（区划表 / 字典快照），放那个分包自己的 `config/` 下，别塞进主包 `config/`——主包每个用户都要下载。⚠️ 代价随之而来：**分包之间禁止互引**，主包与其它分包里的控件就引不到这张表了——只能把控件也搬过来、或反过来把表放主包（按「谁下载」权衡，别两边各存一份）。

- 服务端规则（权限、金额与状态流转、库存判断）禁止在前端重新实现一遍；前端判断只用于交互体验，不能作为安全边界。

### 架构总纲
- **分层**：`pages|packages → composables → api → services → config|utils`，依赖单向向下；禁止反向、跨层、同级成环。
- **职责**：页面只做「调接口 + 渲染 + 反馈」；业务规则与流程编排不得下沉到页面/组件；数据与副作用不得上浮到业务层。
- **收敛**：同一能力只允许一处实现（登录重登、loading、弹窗、路由、存储、色值、**数值归一与金额格式化**）。看到第二处实现就是重构信号，而不是「照抄那份」。
  - 数值 / 金额的现成实现就在 **`utils/number.js`**：`toNum`（空串·`null`·非数字 → `null`，**`0` 原样返回 `0`**）、`numOr`（缺值兜底）、`yuanToWanText`（元 → `¥x.xx万`，缺值印 `--` 而不拼成 `¥--万`）。api 层要按域的配置包一层薄包装就够（只传自己的单位 / 缺值文案），**不要再写一份逐字相同的 `toNum`**。

### 跨语言架构约束（后端 / 其它模块沿用）
- Repository / DAO 层只做数据存取，禁止业务逻辑；第三方服务必须封装，禁止业务代码直调。
- 禁止循环依赖；公共能力下沉到基础设施层或独立工具包。
- 模块划分判据：**能否共用一份业务逻辑描述** —— 能则是一个模块，只有各端完全独立设计两套规则时才拆成不同模块。

### 通用分层（跨语言，2026-12-01 用户口述）

> 本节适用于任何后端/服务端项目；本仓当前是 uni-app 前端，uni-app 四层仍以本文件上半部分为准。两套不冲突：uni-app 是页面/组件/组合式/服务/配置的分层，后端是 controller/service/repository 的分层。

| 层 | 只做什么 | 禁止 |
|---|---|---|
| Controller / Handler / Router | 参数校验、调用 service、组装响应 | 禁止业务规则、事务、SQL、第三方 SDK 直调 |
| Service / UseCase | 业务规则、流程编排、事务边界、权限判定 | 禁止直接拼 SQL、禁止依赖 HTTP 上下文、禁止把响应格式写死 |
| Repository / DAO | 数据存取、查询封装、参数化 | 禁止业务逻辑、禁止跨聚合拼装 |
| DTO / Model / Entity | 数据结构与序列化 | 禁止业务方法、禁止把 DB 实体直接丢给前端 |

- 依赖方向：`controller → service → repository`；禁止反向、跨层、同级成环。
- **业务逻辑不进 controller/component/handler**：controller 只做「接参 → 调 service → 返回」；组件只做渲染与交互。
- **统一错误处理**：业务异常走统一异常/错误码，由全局错误处理中间件/拦截器转换；controller 禁止 try/catch 吞掉后返回 200。
- **统一 API 返回**：响应结构由统一封装产出（`{code,msg,data}` 或项目既有契约），controller 不手拼同义结构。
- **公共能力下沉**：鉴权、日志、限流、序列化、文件上传收进 middleware/基础设施层；禁止每个模块各写一份。

## 来源

用户口述「语言无关 AI 原生工程架构」spec（2026-12-01）的 `architecture` 与「业务逻辑不进 controller / 统一错误处理 / 统一 API 返回」统一规则；与既有 uni-app 分层并存，最后同步 2026-12-01。
