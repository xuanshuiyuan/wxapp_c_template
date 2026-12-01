# demo 模块变更记录

| 版本 | 日期 | 类型 | 概述 | 改动区块 | 详情 |
|---|---|---|---|---|---|
| v1.0.0 | 2026-11-26 | 新功能（模板首建） | C 端模板首建：登录 stub / 列表分页 / 创建 / 删除 / web-view 文档预览全链路；请求层对齐后端模板契约 | demo-login / demo-list / demo-create-delete / demo-webview（均首建） | — |
| v1.0.1 | 2026-11-26 | 修复 | 按评审清单修复：demoApi options 透传、lastCreated 补 name、登出清 demo store、create 主动登录拦截、webview 同源白名单、demo 登录 production fail-closed | demo-list / demo-create-delete / demo-webview | [versions/v1.0.1/](../../versions/v1.0.1/) |
| v1.1.0 | 2026-12-01 | 重构（组件化） | 页面统一改用 `app-hud-page` 页壳与 `app-button` / `app-input` / `app-field-block`；R1 薄荷白基线；新增 38 个 `app-*` 与组件演示页 | demo-login / demo-list / demo-create-delete | [versions/v1.1.0/](../../versions/v1.1.0/) |
