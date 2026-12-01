---
name: rule-style-css
description: 在本项目写样式、改颜色/字号/间距/圆角/阴影、需要原子类或版式块（卡片、按钮、列表、徽标、宫格、筛选、分段 Tab、底部栏）、给新项目换主色换肤、做新业务页面视觉、或遇到小程序样式不生效时使用。规定 theme.scss 唯一值源、三层样式结构与加载顺序、可用 token / 原子类 / scaffold 类名全清单、尺度基准、CSS 兼容黑名单，以及业务页默认视觉「HUD 座舱视觉语言」（四层结构 / 圆角尺度表 / 流光节奏 / 芯片档位 / 图标约定）——2026-11-30 起视觉基线 = R1 薄荷白（主色 #12B981、17px 圆角、极轻阴影），完整规范见 docs/design/design-system/。
---

# rule-style-css

> **本文件含「硬性禁令」小节（原 `rules/scaffold-musts.md` §6 已迁入，唯一权威）。**
>
> **路径口径**：本文件内不带前缀的模块路径（`common/` `styles/` `components/` `config/` `pages/` `packages/` `static/` `uni_modules/` `services/` `main.js` `App.vue` `pages.json` `manifest.json` `uni.scss`）**均相对 `src/`**——2026-09-20 起工程为 uni-app CLI 结构，业务代码全部在 `src/` 下，`@/` 别名 = `src/`。仓库根只放构建链文件（`package.json` `vite.config.js` `index.html` `.env*` `jsconfig.json` ）与 `.claude/` `docs/`；架构说明在 `.claude/project-meta/architecture.md`（不是 `docs/`）。uview 组件速查表若本机存在 `docs/uview-plus-components.md` 则优先读，未生成时直接看 `src/uni_modules/uview-plus/components/<name>/<name>.vue` 的 props / JSDoc。

样式只有三层，**「值」只在一处定义**：

```
src/common/css/theme.scss  ← Design Token 唯一真源（只准有变量，禁止任何 CSS 规则）
   ↓ 经 src/uni.scss @import → uni-app 自动注入每个 scss 块（含页面 scoped 样式）
src/common/css/base.scss   ← page 默认观感 + .t-* 语义文字 + 原子类（.c-* .fz-* .m-* …）
src/styles/scaffold.scss   ← 版式块（.page .card .list-item .chip .kv .pill .badge .tip .state .more .qic .arrow-link .hud-* …）
src/common/css/main.css    ← ColorUI（只当布局原子类用）
```
加载顺序在 `App.vue` 的全局 `<style lang="scss">` 里：uview `index.scss` → `main.css` → `base.scss` → `scaffold.scss`。**不要在页面里再 @import 这些文件**（已被注入/全局生效）。

## 四条规矩（条文以本文件「硬性禁令」小节为准，这里说的是它们的来由与边界）

1. **主色只在 `theme.scss` 定义**；`config/theme.js` 是它的 JS 镜像（给组件 `color` prop 用）。改色两处一起改，`theme.scss` 是真源。
2. 页面 `<style scoped>` **只写该页独有的结构**；通用的走原子类或 `scaffold.scss`。**页面重复出现的视觉结构 → 抽成 `app-*` 组件（UI Kit），不在页面复制 CSS**；只有纯视觉 token 组合（卡片/胶囊/徽章等）才留 scaffold 类；组件样式集中一组 CSS 变量。
3. ColorUI 与自有原子类**共存但不混用**：布局类（`.flex` `.flex-wrap` `.justify-between` `.align-center`）和 `.solid-*` 可以继续用 ColorUI；**颜色 / 字号 / 间距一律走本项目的 `.c-* .fz-* .m-*`**。两套只在 `.text-center/.text-left/.text-right`、`.grid` 重名且语义一致。
4. 单位统一 `rpx`（750 设计稿基准，别写 `upx`）；**写死颜色前先问自己是不是该用 token**。

## Token 全清单（`src/common/css/theme.scss`，唯一真源）

```scss
/* 主色 */        $color-primary #12B981（CTA/进度条/标题竖条/瓦片/选中芯片/活跃分页）
                   $color-primary-dark #0E8F68（按下态/图标 accent/次级强调/选中 Tab 底）
                   $color-primary-deep #0B4F3C（深底/深色文字）
                   $color-primary-light #EAFBF4（主色浅底）  $color-primary-mid #A7F3D0（中浅/禁用主色）
                   $color-secondary #34D399（次级绿/渐变高光）
/* 数值强调 */    $color-accent #0E9C6C（金额/大数字/预计日期）  $color-accent-soft #E8FBF2
/* 语义色 */      $color-success #0E9C6C  $color-warning #F59E0B（暖橙，**字面值，不许 alias accent**）
                   $color-danger #D9534F  $color-info #3B82C4（信息蓝）
                   浅底/深字：$color-{success,warning,danger,info}-light / -dark；$color-purple #6D5AC4 + -light
/* 标签 */        $color-tag-warm-bg #FFF5E4  $color-tag-warm-fg #B87508（促销「惠」）
/* 文字 */        $text-title #12362C  $text-main #2C3A34  $text-sub #6B8A7F  $text-muted #93AFA4
                   $text-disabled #C3D2CC  $text-inverse #FFF  $text-on-yellow #FFF（主色底白字，历史名）  $text-on-yellow-2 rgba(255,255,255,.7)
/* 背景填充 */    $bg-page #F7FBF9（页面底）  $bg-card #FFF  $bg-fill-weak #F7FBF9（页底/信息条）  $bg-fill-chip #F2F9F6（芯片/骨架）
                   $bg-fill-icon #0B4F3C  $bg-fill-icon-soft #EAFBF4  $bg-fill-inverse #0B4F3C
                   $bg-hero linear-gradient(150deg,#F1FCF6,#DFF9ED 46%,#C9F4E1)
                   $bg-stat-band linear-gradient(135deg,#0E8F68,#0A6E51)（统计深绿带）
                   $bg-hover #F2F9F6  $bg-mask rgba(0,0,0,.45)
/* 窗口底色 */    $nav-solid #FFFFFF ← 导航栏 / tabBar / pages.json 三处同值
/* 描边 */        $border-color #E4F1EB  $border-color-2 #E4F1EB  $divider-color #EFF7F3
                   $line-chip #D3F1E4  $border-hero #D3F1E4（Hero / 选中浅标签）
/* 字号 rpx */    micro 21 / caption 23 / body 25 / label 29 / cta 33 / price 35 / tab 42 / display 46 / hero 80
                   旧名：xs sm base md lg xl 2xl 3xl（新代码优先语义名）
/* 字重/行高 */   $fw-bold 700 $fw-semibold 600 $fw-medium 500 $fw-regular 400
                   $lh-display 62 $lh-hero 80 $lh-tab 54 $lh-price 46 $lh-cta 42 $lh-label 38 $lh-body 35 $lh-caption 31 $lh-micro 27
                   $lh-tight 1.25 $lh-base 1.6 $lh-loose 1.8
/* 间距 rpx */    $sp-0-5 4 $sp-1 8 $sp-1-5 12 $sp-2 16 $sp-3 24 $sp-4 32 $sp-5 40 $sp-6 48 $sp-7 56 $sp-8 64 $sp-10 80
                   $page-padding 32 $card-padding 32 $card-gap 24 $section-gap 12 $chip-gap 16 $nav-height 84
/* 安全区 */      $safe-top / $safe-bottom / $safe-left / $safe-right（唯一来源，禁止手写 env）
/* 底栏 */        $bottom-bar-gap 16（两行写法：纯 rpx 回退 + calc 叠安全区）
/* 圆角 */        $rd-card 34（卡片）  $rd-tile 30（小卡/瓦片）  $rd-cat 28（分类卡）
                   $rd-chip 24（搜索/输入/tip）  $rd-search 24  $rd-tab 18（分段 Tab）  $rd-hero 42（Hero）
                   $rd-button 20（按钮）  $rd-tag 999  $rd-badge 999  $rd-pill 999  $rd-lg 34
                   旧名：sm→chip  md→card  full→pill
/* 阴影/发光 */   $shadow-card 0 4rpx 10rpx rgba(16,60,45,.035), 0 24rpx 52rpx -36rpx rgba(16,60,45,.22)
                   $shadow-float 0 32rpx 80rpx -36rpx rgba(16,60,45,.28)
                   $shadow-tab 0 4rpx 10rpx rgba(16,60,45,.035)
                   $glow-primary 0 0 40rpx rgba(18,185,129,.18)
                   $shadow-bottom-bar 0 -6rpx 20rpx rgba(16,60,45,.06)
/* 组件尺寸 */    $size-cta-h 92 $size-chip-h 46 $size-icon-circle 38 $size-icon-button 84 $size-tab-underline-w/h 36/6
/* z-index */     $z-refresher 90 $z-nav 100 $z-bottom-bar 200 $z-editor 300 $z-popover 500 $z-loading 9000 $z-modal 10000 $z-toast 11000
/* 动效 */        $ease-standard cubic-bezier(.4,0,.2,1)  $duration-fast .15s  $duration-base .25s
```

> **当前视觉基线（2026-11-30）**：R1 薄荷白 Mint Clean，白底 + 薄荷绿、17px 圆角、极轻阴影。
> 规范文档在 `docs/design/design-system/`（`mint-clean.md` / `tokens.json` / `page-specs.md`），
> 当前模板样张 `docs/design/mint-clean-preview.html`，历史原型 `docs/design/archive/`。
> `docs/` 不进版本库，但本机可用。

> ⚠️ `theme.scss` 只写变量、不写 CSS 规则；`$color-warning` 必须是字面值，不能 alias 主色/强调色。
> 新增间距档要同步 `base.scss` 的 `$spacing-steps`，否则原子类生成不出来。

## 原子类清单（`src/common/css/base.scss`）

| 组 | 类名 |
|---|---|
| 语义文字 | `.t-h1 42 .t-h2 33 .t-h3 29`（标题三级，均 600 重；三档走 `$fs-2xl/$fs-xl/$fs-lg`，**base.scss 里 44/36/32 的行内注释是旧值，以 token 为准**） `.t-body .t-desc .t-note .t-strong .t-num .t-link .t-disabled` |
| 颜色 | `.c-primary .c-success .c-warning .c-danger .c-info .c-title .c-main .c-sub .c-muted .c-disabled .c-white .c-link` |
| 背景 | `.bg-page .bg-card .bg-hover .bg-primary .bg-primary-light .bg-success-light .bg-warning-light .bg-danger-light` |
| 字号 | `.fz-xs 21 .fz-sm 23 .fz-base 25 .fz-md 25 .fz-lg 29 .fz-xl 33 .fz-2xl 42`（旧名映射来的，**`.fz-base` 与 `.fz-md` 同值 25**；无 `.fz-3xl`，要 46 用 `$fs-display` 写样式） |
| 字重/行高 | `.fw-normal 400 .fw-medium 500 .fw-bold 600` / `.lh-tight 1.25 .lh-base 1.6 .lh-loose 1.8`（⚠️ `.fw-bold` = **600**，与 token `$fw-bold` = 700 不是同一档，要 700 得直接用 `$fw-bold`） |
| 间距 | `.m- .mt- .mr- .mb- .ml- .mx- .my- .p- .pt- .pr- .pb- .pl- .px- .py-` × **4/8/12/16/20/24/32/40/48/64/80**（数字即 rpx，源 `base.scss` `$spacing-steps`） + `.m-auto .mt-auto` |
| 圆角阴影边框 | `.rd-sm 24 .rd-md 34 .rd-lg 34 .rd-full 999`（R1 薄荷白取值；`sm` 跟 `$rd-chip`、`md/lg` 跟 `$rd-card`） / `.shadow-card .shadow-float`（`$shadow-bottom-bar` 只在 scaffold 内部用，无原子类） / `.bordered .no-border` |
| 文本 | `.ellipsis .ellipsis-2 .justify-text .text-left .text-center .text-right` |
| 细线 | `.hairline-top .hairline-bottom`（`1rpx solid $divider-color`——小程序端 1rpx 比 1px 更稳，不是 0.5px 方案） |
| 布局 | `.flex-v-center .flex-h-between .flex-col .flex1 .flex2 .flex3 .flex-basis-auto .hidden .pointer` |

页面级排版用 `.t-*`（一类一个角色），**卡片内标题仍走 scaffold 的 `.card__title`**；要微调就叠原子类（`.t-h3.c-primary`）。

## 版式块清单（`src/styles/scaffold.scss`，2026-10-30 按换肤后真源校正）

| 类别 | 类名 |
|---|---|
| 页面（浅色常规） | `.page` `.page--hero` `.hero` `.hero__name/desc/meta/tag` |
| **页面（HUD 座舱页壳）** | `.hud-page`（flex 列 + 锁 100vh + **薄荷白底**：`linear-gradient(180deg, $bg-page → $bg-fill-weak)` + 顶部主色氛围光；**导航栏 / tabBar / `pages.json` 窗口底色必须同为 `$nav-solid #FFFFFF`**） `.hud-page__scroll`（`flex:1 min-height:0`，滚动走内部 scroll-view） `.hud-page__body`（接管内边距：顶 `$sp-3` / 左右 `$page-padding` / 底 `$sp-10 + var(--tab-overlay,0)`）——**tabBar 页与绝大多数业务子页共用**，tabBar 业务页默认走这族而非 `.page`；**表单页专用变体 `.hud-page--scroll`**（只改「不锁视口」：`height:auto` + `min-height:100vh` + `overflow:visible`，让页面自身滚动、键盘弹起时系统才能滚到输入框；底部用 `var(--kb-height)` 垫余量，见 `useKeyboardOffset`）；**tab 页统一用 `app-hud-page`（App Shell，内部已 scoped 重声明这组样式）**，新 tab 页不要再手写 navbar/scroll-view/tabbar 壳 |
| **HUD 舱卡** | `.hud-frame` + `.hud-panel`（主舱双层，**圆角 34/32**；外层 = 静态主色渐变描边 + `box-shadow: $shadow-card, $glow-primary`，内层 = 白瓷面 + 左上极淡主色打光）；**流光变体** `.hud-frame--flow`（`background-size:200%` + `4.5s linear infinite`，**只给主模块**（一屏最多一两处））；**矮舱变体** `.hud-frame--band` + `.hud-panel--band`（圆角 **20/18**，且**带舱 `box-shadow: none` 去投影**——矮舱投影会糊在圆角外成脏块） |
| **HUD 瓦片** | `.hud-tile`（88×88 图标底盘，**圆角 30**，主色淡渐变 + `inset 1rpx` 主色发丝环） `.hud-tile__plate`（内缩 2rpx 瓷面盘底，圆角 `30 − 2`） `.hud-tile__icon`（44×44，**不再带辉光**）——宫格 / 服务列表 / 卡片系组件共用 |
| 卡片 | `.card`（圆角 `$rd-card 34` + `$shadow-card` + `inset 1rpx $border-color`） `.card--overlap` `.card__head` `.card__title`（**主色左竖条** `$color-primary → $color-primary-dark` 竖向渐变） `.card__aside` |
| 按钮 | **统一用 `<app-button>`**（`variant/size/block/loading/disabled/openType`，样式已收进组件）；scaffold `.btn*` 已删除 |
| 分段 Tab | **统一用 `<app-seg-tabs>`**（样式已收进组件 scoped）；scaffold `.seg-tabs*` 已删除 |
| 知识库操作卡 | `.kb-actions` / `.kb-action`（白底 + `$shadow-card` + 1rpx 描边，圆角 `$rd-cat 28`）/ `.kb-action__icon` + `--blue/--amber/--green/--purple`（语义浅底）——**不用主色实底** |
| 列表 | `.list-item` `.list-item--hover` `.avatar-letter`（圆角 **34** `$rd-card`） `.avatar-letter--round`（正圆） |
| 标签 | `.badge`（**胶囊 `$rd-tag`**） `.badge--on/off/warning` `.badge-split`（胶囊） `.badge-split__left/__right`（左深墨右白底的分栏徽章，高 38；**当前 scaffold 已备、页面无消费方**） |
| 筛选 | `.chip-scroll` `.chip`（**胶囊 `$rd-tag`**，高 46） `.chip--on` |
| 状态 | `.state` `.state__text` `.state__retry` `.more` |
| 宫格 | `.grid` `.grid__cell`（宽 50%，两列） `.tile`（圆角 **34**，高 112） `.tile--hover` `.tile__label/desc` |
| 键值 | `.kv` `.kv__k`（宽 170） `.kv__v` |
| 其他 | `.tip`（圆角 **24** + `rgba($color-warning,.10)` 底） `.divider` `.text-muted` `.safe-bottom` `.footer-bar` `.qic`（图标底盘基础版，检索兜底卡仍在用） `.arrow-link`（行内「文字 + 箭头」，箭头统一 `app-chevron`） |

`.safe-bottom` / `.footer-bar` 内部走 `theme.scss` 的 `$safe-bottom` + `$bottom-bar-gap` 常量 —— 有底部操作栏**首选 `<app-footer-bar>` 组件**（组件优先定版；scaffold `.footer-bar` 为兜底），别再手写 `padding-bottom`（投影走 `$shadow-bottom-bar`）；自己拼固定底栏时也必须是 `calc(#{$bottom-bar-gap} + #{$safe-bottom})`（**全项目一个数，不许改**），**禁止手写 `env(safe-area-inset-*)`**（禁令与用法见 `rule-multiplatform` §3）。

## 尺度基准（小程序里按钮做大很笨重，固定这几档——2026-11-30 按 R1 薄荷白 `scaffold.scss` 真值重校）

| 元素 | 尺寸 |
|---|---|
| 按钮 `<app-button>` | `sm` 高 **52** / 字号 23 / 胶囊；`md` 高 **64** / 字号 25 / 圆角 20；`lg` 高 **88** / 字号 33 / 圆角 20；`primary` 主色 135° 渐变 + 白字，`ghost/soft/default/danger` 见组件顶部 CSS 变量 |
| 页面主 CTA 放大档（各页自绘 `.cta`） | 高 **136** 主色渐变块 + 圆角 **20** + 主色投影（页面自绘；**不在 scaffold 里**） |
| 分段 Tab `<app-seg-tabs>` | 高 **64** / 字号 25 / 圆角 **18**（`$rd-tab`）/ 容器白底 + 下线 1rpx `$divider-color`；选中主绿底 `$color-primary-dark` + 白字 + `$shadow-tab`（组件 scoped，scaffold 不再提供） |
| 知识库操作卡 `.kb-action` | 三列 / 内边距 24×16 / 圆角 **28**（`$rd-cat`）/ 白底 + `$shadow-card` + 1rpx 描边 |
| 筛选 chip `.chip` | 高 **46**（`$size-chip-h`）/ 字号 25 / **胶囊 `$rd-tag`(999)** / 左右内边距 24 / 底 `$bg-fill-chip`，选中 `--on` 走白底 + `$color-primary` 描边 |
| 徽标 `.badge` | 高 **30** / 字号 23 / **胶囊 999** ｜ 分栏徽章 `.badge-split` 高 **38** / 胶囊 ｜ 头部标签 `.hero__tag` 高 40 / 圆角 **24**（`$rd-chip`） |
| 列表头像 `.avatar-letter` | **72×72**，圆角 **34**（`--round` 变正圆）/ 字号 25 / 右间距 24 |
| 宫格 tile | `.tile` 高 **112**（内边距 32、圆角 **34**、底 `$bg-fill-weak`）｜ HUD 瓦片 `.hud-tile` **88×88**（圆角 **30**）、内图标 `.hud-tile__icon` **44×44** |
| 卡片 `.card` | 内边距 **32 四边均一**（`$card-padding`）/ 卡间距 **24**（`$card-gap`）/ 圆角 **34**（`$rd-card`）/ 投影 `$shadow-card` + `inset 1rpx $border-color`；卡头 `.card__head` 高 48、下外边距 24 |
| 列表行 `.list-item` | 上下内边距 24（`$sp-3`），行底 1rpx `$divider-color`（去末行线用 **`.a + .a` 相邻兄弟**，见下） |
| 页面内边距 | `.page`：左右 32（`$page-padding`）/ 底 80（`$sp-10`）｜ HUD 页壳 `.hud-page__body`：顶 24 / 左右 32 / 底 80 + `--tab-overlay` |
| 键值行 `.kv` | 上下 8 / 键列宽 170 / 字号 25；状态块 `.state` 内边距 64×48；`.footer-bar` 内边距 24×32 |

> 备用档（theme 里已定义、scaffold 与页面**当前均未消费**，别误以为已生效）：`$size-cta-h 92`、`$size-icon-circle 38`、`$size-tab-underline-w/h 36/6`、`$nav-height 84`、`$border-color-2`、`$bg-fill-inverse`。
>
> ⚠️ **圆角档位就这么几个（R1）**：**34**（卡片/舱体/瓦片内层/头像）/**30**（小卡、HUD 瓦片）/**28**（分类卡）/
> **24**（搜索框、输入框、tip、小标签底）/**18**（分段 Tab）/**42**（Hero）/**20**（按钮、页面大 CTA）/**20/18**（矮舱）/**999**（芯片、徽章、胶囊）。
> **别再自造 8 / 16 / 44 这类旧值**；双层结构内层恒 = 外层 − 2rpx。

## 换肤 / 复用这套样式（这就是分三层存在的意义）

1. 颜色/字号/间距的值 → **只改 `src/common/css/theme.scss` 一个文件**，base、scaffold、页面里的 token 引用全自动跟随；
2. 同步 `config/theme.js`（JS 镜像，逐项镜像 `theme.scss` 的全部颜色 token，含 `warningText{Soft}`、`tagWarm*`、语义浅底/深字；2026-11-30 换肤时已用脚本校验两边 hex 完全一致）；
3. 想改默认背景/正文观感或标题尺度 → 只动 `base.scss` 的 `page {}` 与 `.t-*`。

2026-10-29 换肤实测出来的三条附加口径：

- **改主色动 `$color-primary` / `-dark` / `-deep` / `-light` / `-mid` + `$color-secondary`，并同步 `config/theme.js` 的同名 key**；页面里不要再写历史品牌色别名。
  ⚠️ 但**不要顺手把 `$color-warning` 也改成别名指向 alias**——它在 2026-10-29 被刻意拆成字面值，
  否则「告警」会跟着主色变绿、红黄绿三档语义全废。
- **`$nav-solid` 是三处同值项（R1 = `#FFFFFF`）**：`theme.scss` 的 `$nav-solid`、`app-navbar` 的底色、`pages.json` 的
  `globalStyle` 与各页 `backgroundColor / backgroundColorTop`。只改一处，下拉回弹就会露出色差白块。
- **主色底上的文字是白的**（`$text-on-yellow #FFFFFF`）。旧稿里「黄底墨字」的 `color: $text-title` 一律要改，
  否则深墨压深绿读不清（原项目换肤时补过 7 处遗漏，口径照用）。

`base.scss` / `scaffold.scss` 里没有写死色值（浅色底用 `rgba($token, α)` 从 token 推导），整体拷走即可复用。

## 组件库跟色机制

`base.scss` 的 `page {}` 把 uview-plus 的 CSS 变量覆盖成项目 token：
```scss
/* 主色 */ --up-primary / --up-primary-dark / --up-primary-disabled / --up-primary-light
/* 语义 */ --up-warning{,-dark,-light} / --up-success{,-dark,-light}
           --up-error{,-dark,-light} / --up-info{,-dark,-light}
/* 文字/边框/底 */ --up-main-color / --up-content-color / --up-tips-color / --up-light-color
                   --up-disabled-color / --up-border-color / --up-bg-color
```
→ 按钮、开关、选中态、分割线**自动跟色，不用逐个组件传 `color`**。需要传色的只有收字符串 prop 的那些（走 `theme.js`，见 `rule-ui-components`）。骨架屏的灰块色另外由 `app-skeleton` 用 `--up-skeleton-bg-color` / `--up-skeleton-shimmer-color` 映射到 token。

## 本文件独有的解释与实测差异

- **暗面 UI 的色档豁免（2026-09-22 定）**：本项目全局 token 是**浅舱**体系（白瓷面 + 深墨字），没有「压在全屏相机预览上的暗色 UI」这一族。原项目扫码取景层需要的那几个色（`#12141A` 底 / `#2A2E38` 渐变亮端 / `#FFE58A` 暗面提亮黄 / `#B3282D` 权限拒绝带红）**为全局找不到对应的单页特例**（本仓当前无扫码页，`platform.js` 能力档仍在；将来做暗面浮层照此口径），处理口径：
  ① **有全局档的一律直接用 token**——白 = `$text-inverse`、深墨 = `$text-title`、卡片白底 = `$bg-card`，半透明写 `rgba($token, α)`；
  ② **确无对应的收成页面内具名 SCSS 变量**（范本 = 业务页样式块顶部按域命名的 SCSS 变量，带 why 注释），**禁止把 hex 散在每条规则里**；
  ③ 只为单页服务、无换肤需求，**不许为它扩全局 token 表**（一档全局色会牵动 `theme.js` 镜像与所有页面）。
  判据：同一值被 ≥2 个页面需要 → 才提全局档；只 1 页用 → 页内具名变量 + 注释说明为什么不开档。

- 为什么 token 不能直接写进 `base.scss`：`base.scss` 带样式输出，一旦被 `uni.scss` 注入，**全部原子类会在每个页面重复打包**；所以「值」必须独立成纯变量的 `theme.scss`。
- ⚠️ 间距档位两向不重合（旧文档说「`$sp-*` 没有 4 和 48」已反向——`$sp-0-5`=4、`$sp-6`=48 现在都在）：
  - 原子类档位（`base.scss` `$spacing-steps`）= `4/8/12/16/20/24/32/40/48/64/80`
  - token 档位（`theme.scss` `$sp-*`）= `4/8/12/16/24/32/40/48/56/64/80`
  - 差集只有一个：**20** 有原子类（`.mt-20` 可用）却没有 `$sp-*` 变量——SCSS 里要 20rpx 得先补 token；**56** 有 `$sp-7` 却生成不出 `.mt-56`——模板里要用就先把它加进 `$spacing-steps`（加档流程见上面「新增档位」）。
- 半透明一律 `rgba($token, α)` 编译期推导（含 `$shadow-card` / `$shadow-float`、warning 压深字色 `$color-warning-text` / `$color-warning-text-soft`），换主色时阴影与浅色底自动跟随。
- `base.scss` `page {}` 覆盖的 uview CSS 变量（2026-11-30 起补齐为 24 个）：`--up-primary{,-dark,-disabled,-light}`、`--up-{warning,success,error,info}{,-dark,-light}`、`--up-main-color`、`--up-content-color`、`--up-tips-color`、`--up-light-color`、`--up-disabled-color`、`--up-border-color`、`--up-bg-color`；不在名单里的组件属性仍需显式传色（骨架屏那两个 `--up-skeleton-*` 是 `app-skeleton` 组件内部自己映射的，不算 `base.scss` 的名单）。
- 验证：工程 2026-09-20 起有 npm 构建链（HBuilderX 不再是编译入口），改全局样式必跑 `npm run verify:mp-weixin` + `npm run verify:h5`（dev 环境模式，production 的 `build:*` 只用于发布）；页面 `scoped` 里 `$color-*` 报 undefined，先查是否绕过了 `src/uni.scss` 注入链。
- `App.vue` 全局块保留 `.uni-row` / `.uni-column` 的 flex 方向补丁（ColorUI 与 uni 内置类混用所需），动全局样式顺序前先看它。

## HUD 座舱视觉语言（2026-11-30 R1 薄荷白：白底 + 薄荷绿 + 17px 圆角 + 极轻阴影）

这套语言只换皮、不换骨：
四层结构、栅格、字号、间距、信息层级一律不动，变的只有**色值**（→ R1 薄荷白）、
**轮廓**（直角斜切 → 圆角，2026-11-30 再统一到 34/30/28/24/18/42/20 档）和
**动效配比**（流光从「所有舱体」收成「只主模块」）。
完整规范见 `docs/design/design-system/mint-clean.md`。
之后的业务页面默认按这套做；值全走 token，本节只规定「组合方式」。

### 四层结构（自底向上）
1. **页面底「薄荷白」** = scaffold **`.hud-page`**（配 `.hud-page__scroll` 滚动区 + `.hud-page__body` 内容层）：
   `linear-gradient(180deg, $bg-page 0%, $bg-fill-weak 60%)` + **顶部主色氛围光**
   `radial-gradient(120% 26% at 50% -4%, rgba($color-primary, .14), transparent 62%)`
   ——⚠️ 这抹绿**只铺很浅的一段（26% 高、起点在框外）**：铺到 40% 会把上半屏整体压绿，白卡浮不起来。
   自绘顶栏背景必须是**与窗口底色同值的纯色 `$nav-solid #FFFFFF`**，`pages.json` 的
   `globalStyle` 与各页 `backgroundColor / backgroundColorTop` 及 tabBar 底色必须同步同值，否则下拉回弹露出区色差成白块。
   `base.scss` 的 `page` 底色也用 `$bg-fill-weak`（H5 端 `uni-page-wrapper` 给 tabBar 预留的那段会露底，纯白就是一条白带）。
2. **舱卡** `.hud-frame/.hud-panel`（scaffold 版式块）：外层 = **静态主色渐变描边**（`115deg`，`.50 → .26 → 墨 10% → .26 → .50`）
   + `border-radius: $rd-card` + `box-shadow: $shadow-card, $glow-primary`；内层 = **白瓷面**
   （纯白 + 左上极淡主色打光 `radial-gradient(120% 85% at 8% -8%, rgba($color-primary,.06), transparent 52%)`），
   圆角 `calc(#{$rd-card} - 2rpx)`（圆角同心、描边等宽）。
   ⚠️ **不要在舱面上再叠「上白下薄荷」的大面积渐变**：页底本身已是薄荷白，卡面再罩一层会整屏糊成一片绿。
   行数少的收尾带换矮舱变体 **`.hud-frame--band/.hud-panel--band`**（圆角 20/18 + `box-shadow: none` 平贴无投影）。
   所有业务卡复用这几类，**禁止手写白卡 + 圆角 + 阴影另造舱体**。
3. **强调层**：主色流光描边（**只给主模块**，走 `.hud-frame--flow`）、主色标题竖条
   （`.card__title::before` 语言，`$color-primary → $color-primary-dark` 竖向渐变）、`$glow-primary` 外发光；
   **数值强调用 `$color-accent`（深绿）**；**暖色提示与告警用 `$color-warning`（暖橙，不要用 `$color-accent`——
   它已是数值强调）**；危险色只给危险/上涨语义。
4. **文字层**：浅底一律深墨四档 `$text-title/main/sub/muted`；舱内不出现白字（深色舱方案已废弃）。
   **唯一例外是主色底**（CTA / 实心芯片）：那里必须用白字 `$text-on-yellow`，深墨压深绿读不清。

### 圆角尺度表（2026-10-29 起 `clip-path` 斜切退役；2026-11-30 R1 统一档位）
| 元素 | 圆角 | 备注 |
|---|---|---|
| 舱卡 `.hud-frame` / `.hud-panel` | **34 / 32rpx** | 外层 `$rd-card`，内层 `- 2rpx`（同心、描边等宽） |
| 矮舱带 `.hud-frame--band` / `.hud-panel--band` | **20 / 18rpx** | 与主舱错开一档做节奏 + 去投影 |
| 图标瓦片 `.hud-tile` / `.hud-tile__plate` | **30 / 28rpx** | `$rd-tile`，内层同样 `- 2rpx` |
| 按钮 / 热帖块 / 封面上传槽 | **20–34rpx** | 按钮 `$rd-button 20`、小件 `$rd-chip 24`、卡片级 `$rd-card 34` |
| 主按钮 / 行内按钮 / 弹窗按钮 | **20rpx** | `$rd-button` |
| 页面主 CTA 放大档（`136rpx` 高主色块） | **20rpx** | 页面独有，不在 scaffold |
| 芯片 / 徽标 / 胶囊 | **999rpx** | `$rd-tag` / `$rd-badge` / `$rd-pill`；头像默认 34（`--round` 变 999） |
| 分类卡 / 分段 Tab / Hero | **28 / 18 / 42rpx** | `$rd-cat` / `$rd-tab` / `$rd-hero` |
| tip 多行提示条 / 输入框 / 小标签底 | **24rpx** | `$rd-chip`，**别用 999**（长文本框会成药丸） |

双层结构 = 外层渐变当描边、内层同形内缩 2rpx 盖底；**内层半径恒 = 外层 − 2rpx**。
新圆角从表里选档，**禁止自造 8 / 16 / 44 这类旧值**（24 现在是合法的搜索/输入档）。仅**图形类**才允许 `clip-path`（闪电标 / 下拉箭头 / 雷达多边形 / 曲线面积）。

### 流光与动效节奏
- **默认静态**（用户 2026-10-29 定「只主模块流光」）：舱体绝大多数是次级模块（原项目 118 处实证），全部巡游既吵又在长列表页掉帧。
  需要流光时给模板加 **`.hud-frame--flow`**（一屏最多一两处），
  样式 = `115deg` 带状渐变（首尾同色近似无缝）+ `background-size: 200%` + `4.5s linear infinite` 位移。
- **scoped 组件里引用流光时 keyframes 必须本地定义**（vue scoped 会改写 animation 名，对不上全局帧）。
- 呼吸点 `2s ease-in-out`（实时点/信标点统一节奏）、刷新环 `0.9s linear`、hover/按压 `$duration-base + $ease-standard`；
  圆角件按下用 `box-shadow` 外发光（`rgba($color-primary, .45)`）而不是 `filter: drop-shadow`。
- 下拉指示器走**贴顶栏下缘的浮层**（z 低于 `$z-nav`，上半截滑进栏体时被栏盖住 = 从栏底「长出来」；restore/abort 淡出）；**scroll-view refresher 槽内禁放视觉内容**——原生回弹收缩时固定高度内容会溢出遮盖（本项目踩过）。⚠️ 指示器**不能钉住不动**：它整块骑在「下拉让出的空档」里、底边贴住被顶下去的内容上沿（否则空档还浅时它会与内容挤在同一块地方，看着像文案被内容压住）——位移用内层纯 px 的 `translateY` + 纯 CSS `bottom` 锚点实现，**不写 `calc(百分比 + px)`**（小程序端 transform 里的 calc/百分比不可靠）。

### 芯片与状态色（浅舱档）
- 芯片 / 徽标一律**胶囊**（`$rd-tag` 999）；选中芯片 `--on` 走白底 + `$color-primary` 描边 + `$color-primary-dark` 字，未选中走 `$bg-fill-chip`。
- 来源/促销芯片：`$color-tag-warm-bg #FFF5E4` 底 + `$color-tag-warm-fg #B87508` 字。
- 语义淡芯片（delta 等）：实色字 + `rgba(实色, .07–.12)` 底 + `rgba(实色, .25)` 描边；也可直接用 `$color-{success,warning,danger,info}-light` 底 + `-dark` 字；warning 字色浅底压深走 `$color-warning-text`。
- 发丝线统一 `rgba($text-title, .06–.08)`；深色舱遗留的 `rgba($text-inverse, …)` 写法禁止再用。
- ⚠️ **红黄绿三档语义不许被主色带跑**：`$color-success #0E9C6C`（健康/正常）、`$color-warning #F59E0B`（关注/暖提示）、
  `$color-danger #D9534F`（异常/危险）各自独立；主色 `#12B981` 是**结构色**，不能拿来表达「正常」或「成功」。
- 知识库分段 Tab 是**白底容器 + 主绿选中**：`<app-seg-tabs>` 选中项为 `$color-primary-dark` 底 + `#FFFFFF` 字（不是白底绿字）；样式在组件 scoped 内，scaffold `.seg-tabs*` 已删除。

### 图标约定
- 模板自带图标只有 **tabBar 两枚 × 两态**（`src/static/tabbar/{name}.png` / `{name}-active.png`）与全局 loading 占位图 `src/static/loading.png`。
  新项目按自己的 tab 数量替换；业务页图标建议同样放 `src/static/` 下按域分目录，不要散在 `uni_modules`。
  `pages.json` 里文字色 `color #93AFA4`（= `$text-muted`）/ `selectedColor #0E9C6C`（= `$color-success` / 选中态）/
  `backgroundColor #FFFFFF`。新增图标按「线稿 + 单主色 accent」生成，**禁止彩色 emoji 或引入填充图标库**。

## 硬性禁令（MUST / MUST NOT）

> 原 `rules/scaffold-musts.md` §6 迁入，**本节是唯一权威**：

- 颜色/字号/间距/圆角/阴影只允许用 token；token 唯一真源是 `common/css/theme.scss`，改色必须同步 `config/theme.js`（JS 镜像，给组件 prop 用）。
- `theme.scss` 只准写变量，禁止任何 CSS 规则（它会被注入每个 scss 编译块，带样式就每页重复打包）。
- 页面 `<style scoped>` 只写本页独有结构；跨页复用的视觉结构**抽成 `app-*` 组件**（样式收进组件，2026-12-01 组件优先定版），只有纯视觉 token 组合（卡片/胶囊/徽章等）才进 `styles/scaffold.scss`；禁止复制到第二个页面（复用判据见 `rule-ui-components`）。
- 单位只用 `rpx`；间距只用生成档位，禁止自定义奇数值（如 `.mt-13`）。
  - ⚠️ **唯一例外：横屏页面**（`pageOrientation: "landscape"`）**必须用 `px`**。`rpx` 按**窗口宽度**换算，
    横屏时窗口宽度是长边（812/844…），1rpx ≈ 1.08px（竖屏约 0.5px）→ 同一份 rpx 样式在横屏下**凭空放大一倍**
    （2026-11-18 手写签名页「画面放的很大」即此）。横屏页里左右安全区仍用 `$safe-left/$safe-right`。
- **自造类名不得与 ColorUI 的全局原子类撞名**（`common/css/main.css` 是 app 级全局样式，**它的类会作用到组件根节点**）——
  尤其两字母档：**`.fr` = `float: right`、`.fl` = `float: left`**（同级还有 `.cf/.pad/.margin/...`，共 448 个类名，写前缀前先 `grep '^\.前缀' src/common/css/main.css`）。
  ⚠️ 撞名的后果不是「样式略偏」而是**整块布局崩**：根节点被浮动后收缩成内容宽并贴边，
  内部 flex 全乱（2026-10-23 三个表单「排列是乱的」：`form-row` 用了 `.fr`；该机制在 H5 侧确证，
  小程序端组件有样式隔离、app.wxss 未必命中组件内部节点，**但改名两端都必须做**）。
  **组件类名一律 ≥3 字母、带语义前缀**（本仓现役 `app-*__*` / `frow__*` / `ainput__*` 都是这么定的；2 字母的 `.os/.nb/.ar` 已于 2026-12-01 迁移为契约全名）。
- 禁止 `gap`、`inset:` 简写、`:only-child` / `:first-child` / `:last-child` / `:nth-child` 等结构伪类（小程序不支持）；单元素特例用显式类。
  - 「除首行 / 末行外都要有分隔线」的通用写法 = **把线给 `.a + .a`（相邻兄弟，末行天然无下一条兄弟）**，
    不要 `border-bottom` + `:last-child` 去线；元素之间隔着别的节点（如分界小标）时，那条分界线由**隔断件自己**给。
  - ⚠️ **但这一招对「组件实例」不成立**：MP 端自定义组件的**宿主是真实元素**（原项目 v1.0.6 已证：
    `app-button` 宿主在 flex 容器里被按内容收缩，而 H5 侧组件不产生宿主节点），两个组件实例的
    内部根节点隔着各自宿主、**不是相邻兄弟** → 兄弟选择器在真机一条线都出不来（H5 反而出线，两端不一致）。
    行 / 项是**组件**时，分隔线改由**组件自己按 prop 画**（本项目 `form-row` 的 `divider` prop，
    调用方给分组内第 2..n 行显式传）；`.a + .a` 只适用于页面里裸 `<view>` 之间。
- ColorUI 只准用布局类；颜色/字号/间距只准用本项目 `.c-* .fz-* .m-*`。
- 禁止在 `uni.scss` 里加项目变量（它是注入通道，不是配置点）。
- 业务页舱卡必须复用 scaffold `.hud-frame/.hud-panel`；禁止手写白卡 + 圆角 + box-shadow 另造舱体（见「HUD 座舱视觉语言」）。
- **圆角只用 `theme.scss` 的 `$rd-*` 档**（34 卡片/舱体 · 30 瓦片 · 28 分类卡 · 24 搜索/输入/tip · 18 分段 Tab · 42 Hero · 20 按钮/大 CTA/矮舱 · 999 胶囊），
  双层结构内层 = 外层 − 2rpx；**禁止自造 8/16/44 这类旧值**。
- **`clip-path` 只准用于图形**（闪电标 / 下拉箭头 / 雷达多边形 / 曲线面积 / 视频进度条）；
  **卡片、按钮、瓦片、缩略图、上传槽、芯片一律用 `border-radius`**——2026-10-29 换肤起斜切语言整体退役。
- **流光只挂主模块**（`.hud-frame--flow`，一屏最多一两处；当前模板页 0 处消费，业务主模块需要时加，以 grep 为准）；禁止把 `animation` 加回 `.hud-frame` 本体（长列表掉帧、抢重点）。
- **暖色语义不许用 `$color-accent`**（它是「数值强调」深绿）：暖提示与告警一律 `$color-warning`；
  `$color-warning` 必须是字面值，不许 alias `$color-accent`（否则告警跟着主色变绿）。
- **主色底上的文字必须是白字 `$text-on-yellow`**，不许写 `$text-title`（深墨压深绿读不清）。
- **导航栏 / tabBar / `pages.json` 窗口底色三处必须同为 `$nav-solid`（R1 = `#FFFFFF`）**；只改一处，下拉回弹就露色差。
- 禁止往 scroll-view refresher 槽放视觉内容（原生回弹收缩会溢出遮盖）；下拉指示器走顶栏下缘浮层 `app-refresher`（骑在下拉空档里、随下拉下移，见动效节奏节）。
