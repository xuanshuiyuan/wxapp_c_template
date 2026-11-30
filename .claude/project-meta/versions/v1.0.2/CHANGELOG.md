# v1.0.2 变更记录

日期：2026-11-30
类型：工程工具（模板开发体验）

## 变更

| 文件 | 变更 |
|---|---|
| `scripts/ide/dev_mp_weixin.sh` | 新增：`BASH_SOURCE` 定位项目根 + 可选 source nvm + `npm run dev:mp-weixin` |
| `scripts/ide/dev_h5.sh` | 同上，`npm run dev:h5` |
| `scripts/ide/dev_prod_mp_weixin.sh` | 同上，`npm run dev:prod:mp-weixin`（production env + watch） |
| `scripts/ide/dev_prod_h5.sh` | 同上，`npm run dev:prod:h5` |
| `init.sh` | 新增第 6 步：`WSL_DISTRO_NAME` 非空且存在 `wslpath` 时，生成 `.idea/runConfigurations/*.xml` 4 个配置（UNC `SCRIPT_PATH` + `wsl.exe` 解释器）；非 WSL 打印跳过提示 |
| `README.md` | 新增「运行指令 / IDE 运行配置」：npm 命令表（H5 dev 为内存产物）、`dev:prod:*` 语义、4 个 WebStorm 配置与手动创建关键项、残留进程清理、`dist/dev` vs `dist/build`；目录树补 `scripts/ide/`；修正 Windows 提示 |

## 关键实现点

- `SCRIPT_PATH` = `$(wslpath -w "$PWD")` + `\scripts\ide\<name>.sh`，兼容 WSL2 的 `\\wsl.localhost` 与 WSL1 的 `\\wsl$`。
- `SCRIPT_WORKING_DIRECTORY=C:/`：IDE 要求 Windows 侧真实路径；脚本自身负责 `cd` 到项目根。
- 生成物在 `.gitignore` 覆盖的 `.idea/` 下，仅本机留存。

## 验证

- `bash -n` 全部脚本通过。
- `dev_prod_h5.sh`：`vite v5.2.8 dev server running at http://localhost:5173/`，端口 5173 监听。
- `dev_mp_weixin.sh`：`DONE Build complete. Watching for changes...`，生成 `dist/dev/mp-weixin/app.json`。
- 临时 worktree 跑 `init.sh`：4 个 XML 生成正确，字段与参考实现一致。
- `npm run check` 通过。

## 未验证

- 未在 Windows 版 WebStorm GUI 里实际点击运行（需 Windows 侧 IDE；命令行等价链路已跑通）。