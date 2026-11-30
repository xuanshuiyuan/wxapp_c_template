# v1.0.3 变更记录

日期：2026-11-30
类型：工程工具（两模板布局统一）

## 统一后的布局（C 模板与 admin 模板一致）

```
scripts/ide/*.sh              WebStorm 启动脚本（唯一脚本源，入库、可执行）
scripts/ide/README.md         失败方案与渲染规则说明
.idea/runConfigurations/*.xml init.sh 按本机渲染（入库，其余 .idea/* 忽略）
```

## 本仓（wxapp_c_template）变更

| 文件 | 变更 |
|---|---|
| `.gitignore` | `.idea/` → `.idea/*` + `!.idea/runConfigurations/` 白名单 |
| `init.sh` | 渲染函数改幂等（`mktemp` + `cmp`，不一致才覆盖）；文件 `chmod 644`；提示改用 `printf`，避免 zsh 的 echo 吞反斜杠 |
| `.idea/runConfigurations/*.xml` | 新增入库：4 个配置，`SCRIPT_PATH` 指向 `scripts/ide/*.sh`（本机 UNC） |
| `scripts/ide/README.md` | 新增：失败方案、关键配置项、渲染与自愈规则 |
| `README.md` | 「IDE 运行配置」改为「`.idea/runConfigurations` 随仓库分发 + init 按本机重渲染」；目录树补 `.idea/` 与 `scripts/ide/README.md` |

## admin 模板（wxapp_admin_template）变更

| 文件 | 变更 |
|---|---|
| `scripts/ide/*.sh` + `README.md` | 新增：与 C 模板同一份脚本/说明 |
| `.claude/templates/wsl-ide/` | 删除（模板源不再需要，避免两份 `.sh` 副本） |
| `.idea/run/` | 删除（脚本统一到 `scripts/ide/`） |
| `.idea/runConfigurations/*.xml` | 重渲染：`SCRIPT_PATH` 改指 `scripts/ide/*.sh` |
| `.gitignore` | 移除 `!.idea/run/` 白名单 |
| `init.sh` | 渲染函数与 C 模板对齐（幂等、wslpath、chmod 644、printf） |
| `README.md` / `.claude/CLAUDE.md` | 更新运行配置路径与目录职责 |

## 验证

- 两仓 `bash -n init.sh`、`bash -n scripts/ide/*.sh` 通过。
- 两仓渲染函数首次执行生成 4 个 XML；重复执行输出「已是当前环境，未改动」。
- `git check-ignore`：运行配置可入库，`workspace.xml` 仍忽略。
- 启动脚本未改内容，沿用 v1.0.2 实测（vite 5173 / uni watch）。