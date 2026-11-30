# v1.0.2 需求记录

日期：2026-11-30
类型：工程工具（模板开发体验，不改业务代码）

## 背景

Windows 版 WebStorm 通过 UNC 路径（`\\wsl.localhost\<distro>\...`）打开 WSL 里的项目时，常规运行配置全部不可用（已在 `dxj_trivolt` 项目实测）：

| 方案 | 失败原因 |
|---|---|
| IDE 的 npm 运行配置 | 调用 Windows 的 `npm.cmd`；cmd 不支持 UNC 工作目录，退回 `C:\` 后 ENOENT |
| Shell Script「脚本内容」模式 | `createCommandLineForScript` 用 `getDefaultShell()` 得到 `/usr/bin/zsh`，却在 Windows 本地启动 |
| cmd.exe 包装脚本 | IDE 把项目内 UNC 的 `SCRIPT_PATH` 转成 Linux 路径再传给 cmd.exe，cmd 找不到 `/home/...` |
| `EXECUTE_IN_TERMINAL=true` | 终端 runner 在 `C:\` 启动本地 shell（`/usr/bin/zsh -i`）失败 |

## 决策（已实测可用）

- 采用 Shell Script「脚本文件」模式 + `wsl.exe`：
  - `EXECUTE_SCRIPT_FILE=true`、`EXECUTE_IN_TERMINAL=false`
  - `INTERPRETER_PATH=C:/Windows/System32/wsl.exe`
  - `INTERPRETER_OPTIONS=-d <distro> -e bash`
  - `SCRIPT_PATH` 为项目脚本的 Windows UNC 路径（IDE 自动转 Linux 路径）
  - `SCRIPT_WORKING_DIRECTORY=C:/`（必须是 Windows 侧存在的路径，不能是 UNC）
  - `INDEPENDENT_*` 三项均为 `true`
- 启动脚本放**受版本库跟踪**的 `scripts/ide/`，而不是 `.idea/run/`：
  - `.idea/` 被 `.gitignore` 忽略，脚本放进去会随克隆丢失；
  - 脚本用 `BASH_SOURCE` 反推项目根（`scripts/ide/` 上两级），换机器/换目录不改；
  - 非交互 bash 不加载 `.bashrc`/`.zshrc`，脚本显式 `source ~/.nvm/nvm.sh`（不存在则跳过）。
- 机器相关的 `.idea/runConfigurations/*.xml`（绝对 UNC 路径每个克隆不同）由 `init.sh` 在 WSL 场景生成，不提交版本库。
- 生成 4 个配置：`dev:mp-weixin` / `dev:h5` / `dev:prod:mp-weixin` / `dev:prod:h5`。
- 非 WSL 环境不生成配置，直接在项目根 `npm run dev:*`。

## 验收

- WSL 下 `bash scripts/ide/dev_prod_h5.sh`：vite dev server 启动于 `http://localhost:5173/`。
- `bash scripts/ide/dev_mp_weixin.sh`：`DONE Build complete. Watching for changes...`，产物 `dist/dev/mp-weixin/app.json`。
- 临时 worktree 跑 `init.sh`：生成 4 个 XML，字段与 `dxj_trivolt` 参考实现一致。
- `npm run check`（refs / api / http）通过。

## 未做

- 不把 `.idea/` 加入版本库白名单（每台机器 UNC 路径不同，共享无意义）。
- 未改任何业务代码，不触发业务模块 changelog。