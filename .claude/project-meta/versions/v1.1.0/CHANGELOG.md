# v1.1.0 变更记录

日期：2026-12-01
类型：组件库迁移（38 个 `app-*` + R1 薄荷白 + 组件演示页）

## 代码变更表

| 文件 / 目录 | 变更 |
|---|---|
| `src/common/css/theme.scss` | 换为 R1 薄荷白 token（主色 `#12B981`、`$nav-solid #FFFFFF`、圆角 34/30/28/24/18/42/20） |
| `src/common/css/base.scss` | uview CSS 变量补齐 24 个；语义色 / 文字 / 背景全走新 token |
| `src/styles/scaffold.scss` | 补齐 `.hud-*` / `.pill` / `.arrow-link` / `.qic` 等版式块；删除 `.btn*`（统一 `app-button`） |
| `src/config/theme.js` | 同步 R1 JS 镜像（字符 prop 取色） |
| `src/uni.scss` | uni 变量同步 R1 |
| `src/services/platform.js` | 新增 `isIOS()`（键盘让位用，H5 恒 false） |
| `src/config/app.js` | 新增 `BRAND_LOGO_TEXT`（`app-navbar` 品牌档单字） |
| `src/services/route.js` | 新增 `SHOWCASE_PAGE`；`TAB_PAGES` 保持 home/mine |
| `src/composables/useList.js` | 升级 latest-wins：`reload()` 强制覆盖在飞请求，旧响应不写状态 |
| `src/composables/useKeyboardOffset.js` | 新增（shrink / spacer 两档键盘让位） |
| `src/components/app-*` | 新增 28 个（icon/chevron/section/button/…/field-upload/chat-composer 等），替换 9 个共享组件；删除 `app-cta` |
| `src/components/app-tabbar` | 适配本模板：默认 2 tab（home/mine），`items` 可覆盖，去掉 AI FAB |
| `src/components/app-hud-page` | `--tabbar-fab-rise` 归零；tab 让位变量保持单一推导源 |
| `src/custom-tab-bar/` | 新增：`tabBar.custom=true` 下的原生空壳组件 |
| `src/packages/showcase/index.vue` | 新增：38 个组件的可交互演示页 |
| `src/pages/home/index.vue` | 改用 `app-hud-page current="home" :pull` + `app-button` |
| `src/pages/mine/index.vue` | 改用 `app-hud-page current="mine"` + `app-button`；新增组件演示入口 |
| `src/pages/login/index.vue` | 改用 `app-hud-page page-scroll loading-mask` + `app-field-block` / `app-input` / `app-button` |
| `src/packages/demo/create/index.vue` | 改用 `app-hud-page show-back page-scroll loading-mask` + `app-field-block` / `app-input` / `app-button` |
| `src/pages.json` | 新增 showcase 分包；窗口底色改 `#FFFFFF`；tabBar `custom:true` + R1 配色 |
| `.claude/project-meta/ui-kit.md` | 新增：UI Kit / App Shell 分类、验收清单、依赖与骨架 |
| `.claude/skills/rule-ui-components` | 迁移源仓版：组件优先、全量 props 表、隐性口径 |
| `.claude/skills/rule-style-css` | 迁移源仓版：R1 token / 三层样式 / 尺度表 / CSS 兼容黑名单 |
| `.claude/skills/rule-project-structure` | 迁移并 rebase 为 3 主包页 / 2 tab / 38 组件 |
| `.claude/skills/rule-add-page` | 迁移组件优先骨架（app-hud-page / app-button / app-list-state） |
| `.claude/skills/design-preview` | 调色板同步 R1（`#12B981` 基线） |
| `.claude/CLAUDE.md` / `README.md` | 补「组件优先」、ui-kit 入口、38 组件与组件演示说明 |
| `.claude/project-meta/modules/demo/module.md` | home 页壳描述改为 `app-hud-page` |

## 验证

- `npm run verify:mp-weixin` / `npm run verify:h5`：均 `Build complete`。
- `npm run check`：文档引用 / API 结构 / 请求层全部通过。
- 构建产物：`dist/build/mp-weixin/components/` 38 个 `app-*`；
  home / showcase 页面 JSON 的 `usingComponents` 自动登记（easycom 免 import）。
- H5 headless Chrome：`packages/showcase` 与 `pages/login` 渲染正常，无 JS 运行时错误。

## 未做 / 待确认

- 未提交 git（用户未要求）；`.last-sync` 保持原值。
- 未做真机联调（本机只跑了双端编译与 H5 headless 渲染）；真机包仍按 `dist/dev/mp-weixin` 导入。
- 源仓的 5 tab / AI / 案例业务页未迁入（与模板定位无关）。