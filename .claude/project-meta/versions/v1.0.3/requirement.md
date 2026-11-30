# v1.0.3 需求记录

日期：2026-11-30
类型：工程工具（两模板布局统一；覆盖 v1.0.2 的「.idea 不入库」结论）

## 背景

v1.0.2 的布局：启动脚本在 `scripts/ide/`（入库），`.idea/` 整体忽略。
admin 模板（`wxapp_admin_template`）的布局：`.claude/templates/wsl-ide/` 作模板源，`init.sh` 复制到 `.idea/run/` 并渲染 `.idea/runConfigurations/`，两者都入库。

两仓不一致，用户要求统一，并明确 **`.idea` 需要推送**。

## 决策（用户选定：admin 对齐 C）

- **脚本唯一源**：两模板统一为 `scripts/ide/*.sh`（入库、可执行）；换机器/换目录由 `BASH_SOURCE` 反推项目根。
- **`.idea` 只放行运行配置**：`.gitignore` 改为 `.idea/*` + `!.idea/runConfigurations/`；
  运行配置随仓库分发，其余 `.idea/*`（workspace.xml / 缓存 / shelf）仍本机留存。
- **删除 admin 的复制层**：`.claude/templates/wsl-ide/` 与 `.idea/run/` 全部移除，不再维护两份 `.sh`。
- **init.sh 渲染改幂等**：`mktemp` + `cmp`，内容不一致才覆盖（避免每次初始化产生无意义 git 脏状态）；
  渲染文件 `chmod 644`；Windows 路径统一用 `wslpath -w`（`/mnt/c` 下自动得到 `C:\...`）。
- 与 v1.0.2 的差异：脚本位置不变；**`.idea/runConfigurations/` 从「不入库」改为「入库」**，其余结论继续有效。

## 验收

- 两仓 `.idea/runConfigurations/*.xml` 的 `SCRIPT_PATH` 分别指向各自 `scripts/ide/*.sh`。
- `init.sh` 重复执行输出「已是当前环境，未改动」，文件 mtime 不变。
- `git check-ignore`：`.idea/runConfigurations/dev_h5.xml` 可入库；`.idea/workspace.xml` 仍忽略。
- 启动脚本内容未改，沿用 v1.0.2 的命令行回归结论（vite 5173 / uni watch）。