# 在 latest-aiyunying 使用 GPT-6.3 Astra

本补丁调整代理的说明和选择，不安装渲染器，也不启动歌曲模板。只应用 `.patch` 即可；报告、清单和本机补查工具不用放进项目。

## 应用到指定分支

在 `arena/2df170f0-latest-aiyunying` 的仓库根目录确认 `git status --short --branch`、`git rev-parse HEAD`。基准是 `fa43555b97308db772bbd4e04d51fb8342d92c34`。若此前已应用旧版补丁，不要叠加。若分支又有更新、已有同名文件或未保存改动，先对照 diff；不要为了套补丁清空工作区。把下面的路径替换为下载文件实际位置。

```sh
PATCH="$HOME/Downloads/latest-aiyunying-astra-6.3.patch"
git -c core.whitespace=cr-at-eol apply --check "$PATCH"
```

检查通过后，如确认要写入本地工作区，在同一终端执行：

```sh
git -c core.whitespace=cr-at-eol apply "$PATCH"
git status --short
```

`-c` 仅对本次命令有效，用来保留 `提示词.txt` 的 CRLF。不会提交或推送。两份新增文件默认显示为未跟踪，`git diff` 单独看不到它们。验证站内链接和脚本名可用 Node 22.18+ 执行 `node --test 通用模板/tests/docs.test.mjs`；不需要启动任何 MV 或全量 QA。

## 选择模型和 Skill

从仓库根启动最新版 Codex。在你已经检查并信任的项目中，`.codex/config.toml` 只指定 `model = "gpt-6.3-astra"`。单次选择：

```sh
codex -m gpt-6.3-astra
```

在交互界面用 `/model` 核对实际可用型号，用 `/skills` 查找 `film-template`。客户端没刷新时从仓库根重新打开会话。看不到模型时核对版本、账号、服务商映射和组织策略，配置文件不能授予访问权。不是 Codex 的宿主需要在其自己的模型选择器里选择，不会自动读取 `.codex`。不需要在 Three.js 源码里填模型或密钥。

一次只给出当前任务、目标目录、交付物和权限范围。下列文字是独立示例，按需粘贴到聊天输入框，不是 shell 命令：

- **只读核对**：「仅列出当前生效的项目规则、模型和技能路径。不要执行提示词、修改文件或运行媒体任务。」
- **只做分镜**：「$film-template 针对我本轮提供的歌词，只交付分镜文字，说明对应歌词、角色动作和镜头；不写文件，不生成或渲染媒体。」
- **开发镜头**：「$film-template 仅修改我点名的工程和镜头，沿用本片资源与接口，交付可预览源码、启动方式和已验证范围。不要生图、渲染成片、导出、提交或发布。」

`提示词.txt` 是带音轨和歌词的示例。阅读、编辑、审计均不触发制作。新网页 MV 通常使用 Three.js；需要兼容逐帧工具时沿用 `window.__FILM__`。若客户端不支持原生媒体输入，或任务要求精确时间码，再使用相应工具。自动检查不能替人签收观感。

## 补查本机与账户

可先阅读 `check-local.py`，再用 Python 3.10+ 在本机运行。默认只读常见个人和系统位置；可追加多个明确授权的项目根目录。只查项目可加 `--no-home`。

```sh
python3 -B "$HOME/Downloads/check-local.py" .
```

脚本离线工作，不执行项目内容，输出命中位置、候选类型和行号，不输出配置值或原句。对 SKILL.md 中的相对文档链接仅列目标路径，不跟随读取。跳过常见凭证文件、日志、缓存、符号链接和大文件；记忆仅列位置，需在本地自行核对。结果是候选清单，不是自动删除依据。分享前检查路径中的姓名和项目名，不要发送密钥、会话、原始设置文件或整份记忆。

还需在真实客户端查看：全局及分层规则、个人 skills 和插件、`/mcp`、hooks、Git `core.hooksPath`、自定义指令、记忆、项目说明、账号中的保存 Agent 和会话。保留语言、风格、权限和付费偏好。项目补丁不能更改托管设置或个人设备。

## API 用户可选

本仓库没有现成的模型 API 调用。如另有调用端，先核对配置：`gpt-6.2-astra` 改为 `gpt-6.3-astra`，只移除 `reasoning.mode` 中的 `pro`，保留有效的推理强度。Responses 的 `service_tier` 若为 `ultrafast`，可省略或在接受费用后改为 `fast`。不要自动开启付费提速。

Agents API 有继承规则。如果存量档位为 `ultrafast`，保存的 Agent 必须在同一请求中更新 `model` 和 `service_tier`（`auto` 或 `fast`），只影响新会话；已有会话需一起改 `agent.model` 和 `agent.service_tier`（`null` 恢复自动或 `fast`），不能仅省略旧档位。本次没有向模型或已保存的 Agent 发送请求。

## 回退检查

若应用后没有其他编辑，可先用 `git -c core.whitespace=cr-at-eol apply -R --check "$PATCH"` 检查可逆性。去掉 `--check` 会删掉补丁新增的两份文件并反向写入其余文件，只有在你明确确认并备份后续改动后才执行。不要使用整仓重置。

参考：[GPT-6.3 迁移](https://developers.openai.com/api/docs/guides/latest-model) · [Codex 模型](https://developers.openai.com/codex/models) · [规则发现](https://developers.openai.com/codex/guides/agents-md) · [Skills](https://developers.openai.com/codex/skills) · [配置](https://developers.openai.com/codex/config-basic) · [Hooks](https://developers.openai.com/codex/hooks)
