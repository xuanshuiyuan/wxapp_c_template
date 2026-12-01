# v1.1.0 需求记录

日期：2026-12-01
类型：组件库迁移（`app-*` UI Kit + App Shell + 视觉基线）

## 背景

模板仓 `wxapp_c_template` 只有 10 个 `app-*` 组件、视觉基线是旧版青柠绿；
同源的 `dxj_trivolt_wechat_mini_program` 已把组件层演进到 38 个（30 UI Kit + 8 App Shell）
与 R1 薄荷白基线。用户要求把源仓组件库、样式地基与配套 skills 整体迁入模板，
做成「复制即用」的通用模板。

## 决策

- **整体对齐源仓基础层**：`theme.scss` / `base.scss` / `scaffold.scss` / `config/theme.js` / `uni.scss`
  直接采用 R1 薄荷白（主色 `#12B981`，`$nav-solid #FFFFFF`）；组件依赖的新 token
  （`$color-primary-mid`、`$rd-hero`、`$z-refresher` 等）一并补齐。
- **38 个组件全量迁入**：UI Kit 30 个原样可移植；App Shell 8 个按本仓路由/页面壳适配。
  `app-cta` 删除——其能力已由 `app-button` 吸收，且无页面消费方。
- **App Shell 适配**：模板只有 home/mine 两个 tab，
  - `app-tabbar` 默认 2 tab（可传 `items` 覆盖），去掉源仓的 AI 凸起 FAB；
  - `app-hud-page` 的 `--tabbar-fab-rise` 归零，让位高度由同一组 CSS 变量推导；
  - 开启 `pages.json` 的 `tabBar.custom` + `src/custom-tab-bar/` 空壳，可见栏统一自绘。
- **参考页改写**：home/mine/login/create 全部改用 `app-hud-page`；
  表单页用 `page-scroll`（页面自身滚动 + 键盘余量），按钮统一 `app-button`，
  输入统一 `app-input` / `app-field-block`。
- **组件演示页**：迁入 `packages/showcase`，入口放在「我的」页底部；`services/route` 增 `SHOWCASE_PAGE`。
- **Skills / 文档**：迁入 `rule-ui-components` / `rule-style-css` / `rule-project-structure`，
  并按本仓页数（2 tab / 3 主包页）rebase；`rule-add-page` 同步改为组件优先骨架；
  `design-preview` 调色板改为 R1；新增 `.claude/project-meta/ui-kit.md`。

## 必须带走的隐性口径（源仓真机踩过）

- 组件类名 ≥3 字母 + 语义前缀，写前缀先 grep ColorUI `main.css` 撞名（`.fr` 曾打乱整个表单）。
- 行间发丝线由页面显式传 `divider` prop，不用跨实例兄弟选择器（MP 端组件宿主是真实节点）。
- 页面里禁止 `#ifdef`，端差异收 `services/platform`；安全距离只用 `$safe-bottom` / `$safe-top`。
- 表单页壳用 `app-hud-page` 的 `page-scroll`（页面自身滚动 + 键盘余量），
  内部 `scroll-view` 会被 iOS 键盘顶飞；贴底输入区用 `keyboard-avoid`（shrink）。
- `u-popup` 根节点 `flex:1` 由 scaffold 全局 `flex:none !important` 兜住。
- 跨分包共用组件必须主包 `components/app-*`，分包之间禁止互引。

## 验收

- 双端编译通过：`npm run verify:mp-weixin` + `npm run verify:h5`。
- 静态检查通过：`npm run check`。
- easycom 免 import：构建产物页面 JSON 自动登记 `usingComponents`。
- `packages/showcase` 在 H5 headless Chrome 渲染通过（navbar / seg-tabs / 状态块 / 表单组件均出图）。