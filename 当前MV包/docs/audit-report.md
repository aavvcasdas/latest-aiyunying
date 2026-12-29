# latest-aiyunying | GPT-6.3 Astra 迁移体检报告

仓库 [aavvcasdas/latest-aiyunying](https://github.com/aavvcasdas/latest-aiyunying/tree/fa43555b97308db772bbd4e04d51fb8342d92c34) · 分支 `arena/2df170f0-latest-aiyunying` · 基准 `fa43555b97308db772bbd4e04d51fb8342d92c34`。下文行号指补丁前的文件，新增项除外。

**结论**：主要问题是 Skill 的发现路径和历史规则的适用范围，而非过期模型参数。仓库没有旧 Astra 配置可替换。保留真实创作、权限、媒体和交付约束，补上受信项目的 Codex 入口。这里只做项目迁移，未执行歌曲模板、渲染、生成图片、发布、提交或更改远端。

## 1. 范围与处置

**基准更新**：初检时为 `34457dd`（1,973 个文件），随后上游在 `37a2379` 清理满月篇，在 `fa43555` 清理 paperdoll、刚性本鲸素材、质量对照和迭代稿。按新基准重新扫描、制作和验证。共 402 个文件由上游移除，不属于本次补丁，也未恢复。请勿叠加先前版本。

完整 Git 树 1,571 个文件，含 1,094 个 UTF-8 文本/源码（124 个 Markdown、47 个 TXT、27 个 package.json）、466 个媒体/二进制文件和 11 个 ZIP。另查 474 个 ZIP 内文件，其中 306 个文本、23 个路径带提示词标记。二进制只按路径、类型及相关校验记录盘点，不推断媒体内容。扫描涵盖隐藏文件、所有子工程和脚本，不包括其他分支、未挂载设备或账号内部数据。

原文件：**保留 1,556 / 精简 5 / 改写 10 / 删除 0**；另新增 2 项，补丁共 17 个路径，+112 / -108 行。保留项包括非行为文件，不代表逐个媒体做过观感审核。完整逐文件表见附录及 `inventory.csv`。

| 路径 | 原位置 | 处置 | 理由 |
| --- | --- | --- | --- |
| `AGENTS.md` | 7-17, 19-37 | 精简 | 合并重复说明，明确指令优先级与权限边界。 |
| `.claude/skills/film-template/SKILL.md` | 3, 8-15 | 改写 | 明确触发条件，制作细节移至按需文档。 |
| `提示词.txt` | 1-2 | 改写 | 区分模板与执行授权，保留音轨和歌词原文。 |
| `.codex/config.toml` | 新增 | 新增 | 仅为本项目指定 gpt-6.3-astra。 |
| `.agents/skills/film-template/SKILL.md` | 新增 | 新增 | 增加 Codex 可发现的项目级 Skill 入口。 |
| `docs/mv/制作入口.md` | 1-39 | 改写 | 按分镜、镜头、编码和验证任务定位资料。 |
| `README.md` | 5, 28 | 改写 | 补充 Agent 启动、模型核对与只读用法。 |
| `素材许可与来源.md` | 37-44, 54 | 改写 | 区分历史生图授权、素材溯源与发布许可。 |
| `媒体说明.md` | 4, 22, 165 | 改写 | 限定 MP4 入库例外，旧参数只适用于原片。 |
| `.gitignore` | 21-26 | 精简 | 修正视频入库注释，不改忽略模式。 |
| `docs/prompts/本鲸_图片生成提示词与资产对应.md` | 3, 7-10 | 精简 | 把失效的实验链接改成历史来源，指向现行原文。 |
| `通用模板/README.md` | 63, 378, 464, 529-542 | 改写 | 将历史样板、已清理的骨架与现行用法分开。 |
| `通用模板/角色骨架.md` | 3-5 | 改写 | 标明刚性预览的前提已移除，保留原始设计。 |
| `tools/capture_contract.md` | 54-62 | 改写 | 保留捕获接口与人工验收，修正旧签收路径。 |
| `tools/check_asset_hashes.mjs` | 2-3, 14-15 | 精简 | 移除哈希刷新后直接提交的隐含要求。 |
| `通用模板/cast/source/bake_actions.mjs` | 10 | 精简 | 把失效的全局禁令引用改为脚本局部说明。 |
| `通用模板/tests/docs.test.mjs` | 19-25, 49 | 改写 | 同时检查两个 Skill 入口和共享文档。 |

**删除口径**：删去旧 SKILL.md 的 4 处重复规则表述，逐处如下。它们的有效含义已归并，独有业务或安全约束删除 0 项。另将 2 处旧步骤（模板里先读形象指引、哈希刷新后直接提交）改为按需或须授权，不重复计数。Git 删除行数不等同于规则条数。

| 旧 Skill 原行 | 移除的重复段 | 保留位置 |
| --- | --- | --- |
| 8 | 独立工程与创作自主 | AGENTS.md 完成标准 |
| 12 | 模板可选和没有必读链等否定清单 | AGENTS.md + 制作入口按需选择 |
| 13 | 查看素材源码和笨鱼示例 | docs/mv/制作入口.md 分镜与角色 |
| 15 | 重复判断当前任务和授权 | AGENTS.md 权限与素材 |

根 AGENTS.md：2,799 → 1,843 字节。单个客户端的 SKILL.md：1,038 → 376 字节。根规则与一个技能入口合计 3,837 → 2,219 字节，减少 42.2%。这是 UTF-8 字节比较，不是 token、费用或速度测量，也不假设 Codex 原先能发现 Claude 入口。

## 2. 逐条诊断

### 1. 过时的强制步骤 · 精简

按任务查阅，不把全量 QA 作为起点。根规则本来就没有预读、哈希证明或全量测试门槛。旧骨架与形象指引按具体任务定位。改链接查链接，改人物查索引。CI 仍在 push / pull_request 运行 qa:all，本地只有获准的综合维护才运行。

位置：`通用模板/README.md`、`docs/mv/制作入口.md`、`.github/workflows/ci.yml`

### 2. 过度停工 · 改写

以交付物为完成条件，真正越权时才停。未发现“第一版等审核”的全局规则。分镜、可预览源码和导出有不同完成条件；阻塞一部分时先完成其余部分。删除、付款、凭证、发布、不可逆变更仍需确认，渲染和版本操作也不默认放行。

位置：`AGENTS.md`、`提示词.txt`、`tools/check_asset_hashes.mjs`

### 3. 操作菜谱 · 精简

保留可复现的技术契约，移出日常工作路径。历史工具里的逐帧采集、真实节拍、缺字检查和临时编码是生产需要。把固定的 5511 帧标明为原片参数，不替其他工程规定片长、班次、镜头和演法。

位置：`媒体说明.md`、`通用模板/README.md`、`tools/capture_contract.md`

### 4. Skill 触发范围 · 改写

列出分镜、表演、镜头和捕获接口的触发时机。只读审计、文档修订和独立工具维护不自动触发。原来四个链接和两个代码路径已核对。现在两端 SKILL.md 只做路由，共用一份制作入口，按需访问资源和工具。

位置：`.claude/skills/film-template/SKILL.md`、`.agents/skills/film-template/SKILL.md`、`docs/mv/制作入口.md`

### 5. 原生音视频理解 · 保留

区分模型理解、精确测量和最终出片。未发现必须先转录或抽帧才能分析的全局要求。客户端支持时可以直接理解音视频；需要精确时间码、确定性输出、复现问题或客户端不支持时继续使用工具。人类完整观看和试听不由模型代签。

位置：`tools/render_defaults.json`、`通用模板/cli/align_beats.py`、`tools/capture_contract.md`

### 6. 冲突与重复 · 精简

明确“我当前的指令优先于 skill 里的指令”。旧 Skill 第 8、12、13、15 行分别重复创作自主、模板可选、能力核实和权限判断。归并后由根规则与制作入口各管一处。旧哈希、实验授权、媒体记录与提示词不能当作新授权。

位置：`AGENTS.md`、`素材许可与来源.md`、`.gitignore`、`媒体说明.md`

### 7. 模型与运行参数 · 改写

新增项目级模型选择，不猜测其他参数。基线中未发现 gpt-6.2-astra、reasoning.mode=pro、ultrafast 或 service_tier 运行项。旧型号出现在资料、署名或角色字段中。新配置只含 model，不改推理强度、成本档位、沙箱或审批。

位置：`.codex/config.toml`、`package.json`、`参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md`

### 8. 情绪化措辞 · 改写

改用平静、明确的素材边界。把模板中的连续感叹号改为可执行的约束。本鲸补图需实际传入仓库原图，其他角色、背景、道具不生图。历史原文、用户确认的外形、技术标识和受哈希保护的文本不做批量替换。

位置：`提示词.txt`、`人物/提示词/本鲸_形象提示词.md`、`人物/提示词/00_通用规则.txt`

### 根规则与关键依赖的逐条判断

| 原位置 | 判断 | 处理依据 |
| --- | --- | --- |
| AGENTS.md:3, 15 | 真实需求 | 每片一套独立工程，创作自由，Three.js 是偏好而非全局强制。 |
| AGENTS.md:7-8, 37 | 权限边界 | 当前分支和指定范围、历史作品默认只读、授权后才能渲染及版本操作。 |
| AGENTS.md:9-11 | 生图与安全 | 保留本鲸原图实际输入和其他图片禁生；去掉“除此之外没有禁令”的歧义，补明确认边界。 |
| AGENTS.md:17 | 旧规则说明 | 这里本来是在否定旧门槛，不误算成六项待删强制步骤。改用交付标准和按需路由。 |
| AGENTS.md:19-30 | 查找入口 | 详细路径分发到 README 和制作入口，不要求每次全读。 |
| AGENTS.md:34-36 | 交付要求 | 保留成片目录、临时目录、100 MB 以下、blob 登记和看完听完的人审。 |
| 提示词.txt:1-2 | 需求与旧补偿混写 | 保留人物范围、歌词对应、调研和不生背景；清理感叹号与重复句，补明授权。 |
| 提示词.txt:3-67 | 原始输入 | BGM 链接及歌词含原有空格、遮字、CRLF、末行均未变。 |
| 人物/提示词/本鲸_形象提示词.md:7, 11, 15-24 | 真实偏好与待确认边界 | 约三头身、比例服饰、真人设来源、差分和溯源保持原文；两处适用范围见待确认。 |
| 通用模板/README.md:283-288, 457-466 | 局部技术与视觉要求 | 保留既有项目的确定性、字幕、零水印、不加片尾卡等要求，不迁移为新片必读链。 |
| .github/workflows/ci.yml:3-5, 24-25 | 自动化契约 | CI 在推送和拉取请求时全检，不能当成 Agent 每次修改都要跑的测试。 |
| tools/capture_contract.md + render_defaults.json | 下游契约 | ready()、duration、fps、render(t)、PNG、CRF、码率、像素采样与签收都保留。 |

## 3. 发现路径与索引

基准树仅 1 份根 `AGENTS.md` 和 1 份 `.claude/skills/film-template/SKILL.md`。未发现项目内 AGENTS.override.md、嵌套 AGENTS.md、CLAUDE.md、GEMINI.md、.cursorrules、.cursor/rules、.codex、.agents、独立 MCP 配置、Agent hooks、MEMORY.md 或 Copilot 指令。历史脚本中引用的 agent.md 与旧 skills 路径并不存在。

原技能直接链接 `AGENTS.md`、`README.md`、`人物/角色索引.json`、`docs/mv/制作入口.md`，另提及 `通用模板/` 与 `人物/代码/笨鱼/benyu.ts`；没有独立 references 目录。两份新路由只定位根权限与共享子文档，角色、原图、捕获和引擎资料按用途链接。直接和下游文档按路径列在下面与附录中。

脚本中的词分三类：历史影片的 POSE_PROMPTS 用于下载；素材清单中的 prompt 用于追溯；研究与署名中的模型和 MCP 只是资料。未发现将调用模板发给 LLM 的执行链。项目有捕获 hooks、React hooks 和歌曲 hook，它们不是 Agent 生命周期钩子。旧质量对照与测试已随上游清理。人物.zip 内另有旧提示词副本，未解包写入、删除或恢复。

**遗留风险**：旧骨架预览虽有脚本，`通用模板/engine/tachie-assets.ts` 已不注册 `whale_cutout`，`通用模板/preview/src/rig-inspector.ts` 仍尝试加载它。`通用模板/engine/tachie.ts` 还引用已移除的锚点。仅修正指路，不擅自恢复资产或改渲染器。不能把文档检查通过当成引擎构建通过。

| 重点保留文件 | 类型 | 原因 |
| --- | --- | --- |
| `.github/workflows/ci.yml` | 自动化 | 全量 QA 是 push 和 pull_request 的 CI 契约，不是逐次编辑的必经步骤。 |
| `package.json` | 工具配置 | 保留根脚本与 Three.js 依赖；new、film、preview 仅提示改用目标工程。 |
| `tools/mv-context.mjs` | 自动化 | 只读打印角色索引或提示历史入口，无前置计划、授权或模型请求。 |
| `tools/tests/mv-context.test.mjs` | 自动化 | 验证 11 位候选、资源路径、无强制清单及笨鱼可编辑能力。 |
| `tools/render_defaults.json` | 交付契约 | 保留无损 PNG、CRF、码率、图集过滤等跨 JS/Python 画质参数。 |
| `tools/shoot_film_adapter.mjs` | 交付契约 | 按目标时间采集画面是编码需要，不是给模型理解视频的绕路。 |
| `tools/encode_frames.py` | 交付契约 | 帧序列与音轨编码属真实产线，不能用原生媒体理解代替。 |
| `tools/check_readonly_paths.mjs` | 自动化 | 冻结检查有保护作用；--apply 会改变权限，未使用。 |
| `tools/readonly_paths.manifest.json` | 工具配置 | 冻结基线已有 371 处差异；未经明确授权不刷新清单。 |
| `assets.manifest.json` | 素材规范 | 记录 37 份素材版本；note 中的历史允许措辞不是新增授权。 |
| `tools/visual_motion_qa.py` | 交付契约 | 真实帧运动检测和演示输出是专业 QA，可能写文件，只在相关任务调用。 |
| `docs/通用角色与模板_半成品修改说明.md` | 历史资料 | 保留当次修订里的授权上下文，不把解除禁令沿用到现在。 |
| `remade.md` | 历史资料 | 开头已标明历史档案，保留复现记录，不升级为现行规范。 |
| `对话代码.txt` | 历史资料 | 另一分支《雨爱》的操作与代码摘录，不是自动加载的记忆。 |
| `新建 文本文档 (2).txt` | 历史资料 | 另一份《雨爱》源码会话摘录，旧排镜流程不适用于新任务。 |
| `人物/README.md` | 素材规范 | 区分 11 位候选和 8 位图集角色，明确来源及本鲸补图边界。 |
| `人物/角色索引.json` | 素材规范 | 角色 ID、资源路径与实际 capabilities 供下游使用，哈吉米仍用 gemini。 |
| `人物/代码/笨鱼/README.md` | 素材规范 | 记录可编辑 Canvas 能力，不把导出图当作功能上限。 |
| `人物/代码/笨鱼/benyu.ts` | 业务源码 | 旧 Skill 直接引用的角色源码，不是提示词或代理配置。 |
| `人物动作替换.md` | 素材规范 | 已有动作、贴图和替换接口说明按需引用，不强制固定演法。 |
| `人物/立绘/README.md` | 素材规范 | 立绘技术说明和既有比例按实际素材核对，不重写品牌设定。 |
| `人物/提示词/00_通用规则.txt` | 提示词 | 2.5 头身、纯文字和固定绿幕属于旧工艺，作为原始证据保留，不再生效。 |
| `人物/提示词/本鲸_形象提示词.md` | 提示词 | 保留约三头身的用户原文及原图约束；仓库外原图和模板运行时适用范围待确认。 |
| `人物/提示词/whale_q版_绿幕.txt` | 提示词 | 已有历史标记；保留旧词作来源，不覆盖当前形象。 |
| `设定/README.md` | 素材规范 | 人设入口区分人物事实和参考关系，不令每支 MV 套用同一剧本。 |
| `设定/人物/本鲸.md` | 素材规范 | 本鲸气质、口吻及关系出处是模板选角依据。 |
| `设定/动作库.md` | 素材规范 | 可选动作词表；已指明不扩大生图范围。 |
| `设定/立绘.md` | 素材规范 | 已有造型和比例差异需核实，过去镜头数与时长限制已撤销。 |
| `参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md` | 历史资料 | 模板引用的人设调研；MCP、gpt-6.1-sol、gpt-6-astra 是工具和价格举例。 |
| `参考资料/项目调研/Agent-Reach研究/ai-girls-reference-audit.md` | 历史资料 | 旧型号、额度及 MCP 为引用证据，不是运行配置。 |
| `通用模板/cast/source/whale_redraw_refs/README.md` | 素材规范 | 保留现存像素稿和调色板说明；从旧版本取回素材是可选维护，不是开工要求。 |
| `通用模板/engine/tachie-assets.ts` | 业务源码 | 实际只注册八位单层立绘；保留上游清理结果，不恢复 whale_cutout。 |
| `通用模板/tests/tachie-layers.test.mjs` | 自动化 | 记录刚性素材被移除后的预期行为，与代理模型配置无关。 |
| `通用模板/cli/film.mjs` | 交付契约 | 实测音轨、字幕缺字与编码前置校验保障工程可复现。 |
| `通用模板/cli/align_beats.py` | 交付契约 | 计算真实拍点，不是为了弥补语音理解能力。 |
| `通用模板/cli/align_voice.py` | 交付契约 | 旧 Day 分支的配音切句工具，不是每次分析前必做的转写。 |
| `通用模板/来源/remotion-engine-fix.patch` | 历史资料 | 历史引擎补丁不是自动化入口，本次不套用。 |
| `番外MV/《人是猫》_gpt6.3_3D/文案.md` | 历史资料 | gpt-6.3-astra-max 是历史作品署名，不是模型 ID 配置。 |
| `番外MV/《人是猫》_gpt6.3分层/文案.md` | 历史资料 | 保留既有署名，不能把文案中的型号当成 API 请求。 |
| `番外MV/达拉崩吧/make_covers.mjs` | 自动化 | 注释引用已不存在的 agent.md，仅用于旧封面复现，不恢复口号门槛。 |
| `番外MV/new年轮/源码/src/mv/bundle.ts` | 自动化 | POSE_PROMPTS 由下载包导出，并未发送给生图服务。 |
| `番外MV/new逃离童话镇/src/mv/copy.ts` | 历史资料 | “预设 System Prompt”是片中显示文案，不注入 Agent。 |
| `番外MV/逃离童话镇_fable5.22d/源码/src/mv/fx.ts` | 业务源码 | CastInfo.model 是角色标签而非 LLM 选择器。 |
| `番外MV/人物设定.md` | 历史资料 | 与冻结清单中的哈希不同；保留分支现状，不覆盖历史。 |
| `番外MV/设定表.md` | 历史资料 | 过往作品的角色映射不限制未来选角。 |
| `docs/nianlun/assets/index-DPvtNTEH.js` | 历史资料 | 已构建的《年轮》下载器内嵌旧姿态提示词，不是代理配置。 |
| `5_20AM.mp3` | 媒体文件 | 模板引用的原曲路径在本提交存在；未播放、分析或修改音轨。 |

| 归档 | 文件条目 | 文本 | 提示词路径 |
| --- | --- | --- | --- |
| `fable5.2max年轮.zip` | 40 | 23 | 2 |
| `gpt6.3分层.zip` | 42 | 36 | 0 |
| `new年轮.zip` | 33 | 21 | 0 |
| `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip` | 42 | 13 | 4 |
| `new雨爱.zip` | 36 | 26 | 0 |
| `人是猫3dgpt6.3.zip` | 45 | 37 | 0 |
| `人物.zip` | 114 | 59 | 15 |
| `年轮MV_素材包.zip` | 43 | 25 | 2 |
| `明天你好fable5.2.zip` | 17 | 15 | 0 |
| `雨爱司鱼版.zip` | 20 | 19 | 0 |
| `鱼爱opus.zip` | 42 | 32 | 0 |

## 4. 未挂载与不可直接改写的范围

下表区分常见检查位置与实际可见配置，不能把沙盒未发现理解为个人电脑也没有。当前会话中明确的偏好为中文、先报告、给 diff 和补丁、保留安全边界及 Three.js 通常优先。未臆造其他个人记忆或擅自删除指令。

| 对象 | 位置 | 结论 |
| --- | --- | --- |
| 全局与上级规则 | $CODEX_HOME/AGENTS.override.md、AGENTS.md（默认 ~/.codex/）；仓库根至工作目录各层同名文件；project_doc_fallback_filenames | 当前沙盒全局及上级未发现；真实设备与其他项目未挂载。每层优先读第一个非空覆盖文件，再考虑常规和回退文件。 |
| 其他客户端 | ~/.claude/CLAUDE.md、~/.claude/settings.json、~/.claude/projects/*/memory/、~/.cursor/rules/、~/.cursor/mcp.json、~/.gemini/GEMINI.md、.github/copilot-instructions.md、.vscode/mcp.json | 沙盒与目标分支未发现对应的生效文件。IDE 用户规则、工作区和插件可能另有设置。 |
| 个人与系统技能 | ~/.agents/skills/、~/.codex/skills/、~/.claude/skills/、~/.cursor/skills/、/etc/codex/skills/、客户端内置技能与已装插件 | 常见目录在沙盒未发现。系统内置、组织下发和插件清单需在实际客户端用 /skills 核对。 |
| 模型与审批 | $CODEX_HOME/config.toml、*.config.toml、/etc/codex/{config,requirements}.toml、项目 .codex/config.toml、启动参数及进程环境 | 仓库原本没有模型配置。真实设备的 profile、服务商映射、启动覆盖和管理策略未核验。不回传密钥或环境变量值。 |
| 工具与自动化 | $CODEX_HOME/hooks.json、/etc/codex/hooks.json、.codex/hooks.json、config.toml 中的 hooks / mcp_servers、.mcp.json、.git/hooks/、core.hooksPath、GitHub Actions 设置 | 可见 Git 配置未发现全局 hooksPath；新克隆只有示例钩子。仓库 CI 已检查；原设备 Git hooks、远端变量及组织 MCP 不随克隆提供。 |
| 自定义指令与记忆 | ChatGPT 设置中的自定义指令、个性化与记忆；项目设置中的说明和附件；Codex 设置与 $CODEX_HOME/memories/；组织策略、客户端内置规则 | 未接入个人账号或其他工作区，不能读取或更改。核对语言、语气、篇幅等真实偏好，不因迁移自动清空。 |
| 保存的 Agent 与会话 | OpenAI 平台已保存的 Agent、会话覆盖、托管提示词和外部自动化、CI 变量、其他仓库 | 本次无账号访问权。服务端配置不随仓库补丁自动改变，需分开核对 model、reasoning.mode 和 service_tier。 |

## 5. 需要本人确认

1. **冻结基线**：是否另行授权核对并更新番外 MV 的冻结清单？ `tools/readonly_paths.manifest.json` 清单记录 671 条，当前分支有 1,005 条。352 个新增路径、18 个缺失路径和 1 个内容变化在补丁前就存在。暂时保留全部现状，不重置、解锁或刷新。

2. **本鲸原图的来源**：当轮单独上传、尚未入库的本鲸原图能否用于编辑？ `人物/提示词/本鲸_形象提示词.md` 形象指引第 7 行允许仓库已有或用户提供的原图，根规则只允许仓库已有原图。未改动用户原文；在你确认前采用较窄范围，不能凭文字生成。

3. **通用模板运行时**：第 20 行“不调用通用模板运行时”只针对本鲸形象制作，还是适用于所有新片？ `人物/提示词/本鲸_形象提示词.md` 根规则允许参考历史模板，而形象指引写有局部限制。原文保留；默认独立工程、优先 Three.js，不自动接入旧运行时。

4. **历史压缩包**：上游已移除满月篇，人物.zip 里同名提示词是否需要另行清理？ `人物.zip` 归档内仍有 5 份满月篇绿幕词和旧资料。压缩包不是已启用的技能或提示词库。本次未解包写入、未删除，也未恢复已移除的文件。

许可台账中角色来源和部分录音授权仍待核实。本文不授予任何对外使用许可，不修改历史署名和原始提示词。

## 6. 验证与交付

基准只读检查 `node tools/check_readonly_paths.mjs` 返回非零：352 个新增路径、18 个缺失、`番外MV/人物设定.md` 1 个内容差异。比较对象为清单自身的 671 项，含已不在分支中的历史路径。明细见 `freeze-delta.csv`；未更新清单，未执行 --apply。

**已验证**：在指定 SHA 的本地副本通过补丁预检、写入和反向预检；隔离副本正反向应用后与输入逐字节一致。Node 22 的文档、角色索引相关测试 7/7 通过；37 份资产严格哈希检查通过。补丁前后冻结检查均为非零，差异输出逐字节相同。项目 TOML 只有模型键，两个技能路由一致，受保护目录无改动。

原模板从歌曲链接起的 2,126 字节 SHA-256：`092ebfa38242e0f4d2f6eb4a4d3b7d3ad98cf07775c85da671d60adc7d495ad9`。未运行歌曲、Three.js 工程、写入式 qa:all 或远程模型请求，未验证真实账号权限、模型路由和 MV 观感。

**项目补丁**：`latest-aiyunying-astra-6.3.patch`，SHA-256 `33a91380dd29628ca94f69b25cbc93af6559d9fbcbcbf1f8184890780d54ba43`。补丁基于仓库根路径，含全部 17 个变动文件，不附带历史媒体或修改全局设置。完整用法、API 特例与回退检查见 `agent-guide.md`。

## 7. 完整统一差异

以下供审阅。请用原始 `.patch` 应用，不要从 Markdown 复制，以免编辑器改变换行。

````diff
diff --git a/.agents/skills/film-template/SKILL.md b/.agents/skills/film-template/SKILL.md
new file mode 100644
index 0000000000000000000000000000000000000000..d184369a7fbb1c9c0c8b72f7e5fed3751452b82a
--- /dev/null
+++ b/.agents/skills/film-template/SKILL.md
@@ -0,0 +1,6 @@
+---
+name: film-template
+description: 新建或修改本仓库 MV 的分镜、角色表演、Three.js 镜头，或接入 window.__FILM__ 时使用。不用于只读审计、改文档或单独维护工具。
+---
+
+权限与优先级见 [AGENTS.md](../../../AGENTS.md)。按任务选用[制作入口](../../../docs/mv/制作入口.md)中的角色、预览或逐帧接口说明。
diff --git a/.claude/skills/film-template/SKILL.md b/.claude/skills/film-template/SKILL.md
index 585a3981c1bb77d46f7601b3aaae9eea8c0af4c4..d184369a7fbb1c9c0c8b72f7e5fed3751452b82a 100644
--- a/.claude/skills/film-template/SKILL.md
+++ b/.claude/skills/film-template/SKILL.md
@@ -1,15 +1,6 @@
 ---
 name: film-template
-description: 本仓库是 AI 娘 Q 版 MV 项目。这里只指路，不规定做法。
+description: 新建或修改本仓库 MV 的分镜、角色表演、Three.js 镜头，或接入 window.__FILM__ 时使用。不用于只读审计、改文档或单独维护工具。
 ---
 
-# 这个仓库做什么
-
-一支 MV 一个目录、一套独立工程。故事、选角、表演、镜头、字幕、字体、技术栈由这轮作品自己定，怎么发挥都行。
-
-- 边界只有一页：[AGENTS.md](../../../AGENTS.md)（授权、历史作品只读、生图范围）。
-- 素材与目录：[README.md](../../../README.md)；角色和实际文件：[人物/角色索引.json](../../../人物/角色索引.json)；常用命令：[工具速查](../../../docs/mv/制作入口.md)。
-- `通用模板/` 是可参考的引擎代码，用不用、怎么改随意；没有必读链、没有哈希确认、没有制作计划表。
-- 涉及角色时直接看源码和图，例如 `人物/代码/笨鱼/benyu.ts` 是可编辑的 Canvas 角色，不是静态 PNG。
-
-先按本轮用户要求判断是查阅、改文档、写源码、做分镜还是渲染；没授权渲染/导出/提交就到相应范围为止。
+权限与优先级见 [AGENTS.md](../../../AGENTS.md)。按任务选用[制作入口](../../../docs/mv/制作入口.md)中的角色、预览或逐帧接口说明。
diff --git a/.codex/config.toml b/.codex/config.toml
new file mode 100644
index 0000000000000000000000000000000000000000..6fe3b3381d97d4433462674d773c3d003fe4f2e8
--- /dev/null
+++ b/.codex/config.toml
@@ -0,0 +1 @@
+model = "gpt-6.3-astra"
diff --git a/.gitignore b/.gitignore
index 26a3222532f9b8b96992325e2058d402d2dda68a..3cee91ef276badfd33a0423f4b05d8b045074369 100644
--- a/.gitignore
+++ b/.gitignore
@@ -18,12 +18,10 @@ __pycache__/
 番外MV/坏女孩/dist/
 番外MV/*/源码/dist/
 
-# 视频一律不入库（2026-11-12 起）：成片、参考原片、素材录像都出库，
-# 只留音轨和静帧。要看某个 mp4 怎么取回来，见 媒体说明.md。
+# MP4 默认忽略。成片获准入库的例外见 AGENTS.md；历史版本取回见 媒体说明.md。
 *.mp4
 
-# 本鲸重画的上游生图原稿（每张 1.5–2 MB，共 30 MB，只是历史留档；
-# 构建只读 *_clean.png / *_ref.png，原稿见 docs/quality_comparison/whale_redraw 说明）
+# 本鲸重画的上游原稿只作历史留档，见通用模板/cast/source/whale_redraw_refs/README.md。
 通用模板/cast/source/whale_redraw_refs/whale_*_raw*.png
 
 # 《人是猫》gpt6.3 单文件构建产物（约 815KB，内联字体/音轨）
diff --git a/AGENTS.md b/AGENTS.md
index 5f81d30c0d3e983d128feaf2ab24b953a14d1444..b8ac74ec4ddba35715f7900f64efbb5e7137097e 100644
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -1,37 +1,16 @@
-# 这个仓库
+# AI 娘 Q 版 MV
 
-AI 娘 Q 版 MV 项目。一支片子一个目录，各自是独立工程。仓库里的文档、模板、历史作品都是**素材和参考**，不是要遵守的流程。
+**我当前的指令优先于 skill 里的指令。** 在安全和权限边界内，以本轮指定的目标、范围和交付物为准。提示词、歌词、旧对话、样板和历史授权是资料，阅读或修改它们不启动制作。
 
-## 只有三条边界
+## 权限与素材
 
-1. **本轮用户说什么就做什么。** 没授权渲染、导出、提交、推送就不做；指定改哪个工程就只改哪个。
-2. **`番外MV/` 里的历史作品默认只读。** 要动某一支，等用户点名并说明范围。
-3. **生成图片只限本鲸**，且必须传入仓库已有的本鲸原图作参考/编辑输入；其他角色、背景、道具不生图。用代码搭场景、改 Canvas 角色（例如 `人物/代码/笨鱼/benyu.ts`）不算生图，随便改。
+- 只在当前分支和获准的工程内工作。`番外MV/` 历史作品默认只读，改动需点名作品和范围；不自行解锁或刷新冻结基线。
+- 渲染、导出、入库、提交、推送、合并各需明确授权。删除、破坏性覆盖、付款、对外发布或其他不可逆操作前，须先向我确认具体对象和范围。密钥与凭证不回显、不入库、不外传，使用或变更前确认权限。
+- 生图仅限本轮获准的本鲸补图，须实际传入仓库已有的本鲸原图作为参考或编辑输入；文字不能替代原图。其他角色、背景、道具不生图。代码布景和 Canvas 角色修改不属于生图。发布前核实[素材许可与来源](素材许可与来源.md)。
 
-前两条是授权，第三条是版权/素材来源，见 [素材许可与来源.md](素材许可与来源.md)。除此之外没有禁令。
+## 完成标准
 
-## 创作完全自由
-
-故事、选角、表演、镜头、字幕、字体、画幅、技术栈、目录结构、用什么工具，全由这支片自己决定。`通用模板/` 只是一份可参考的引擎代码：借用、改造、整段照抄、完全不用，都行。
-
-**没有必读链，没有哈希确认，没有制作计划表，没有全员选角声明，没有"开工前先跑某条命令"。** 也不需要为了合规写一段"我没有套模板"的自证。写得少、做得多就行。
-
-## 用得上时再查
-
-| 想找什么 | 在哪 |
-| --- | --- |
-| 有哪些角色、素材文件在哪 | `人物/角色索引.json`、[人物资源入口](人物/README.md) |
-| 人物气质、说话倾向、关系出处 | [设定/README.md](设定/README.md)（参考，不是剧本） |
-| 现成引擎、样板、CLI | `通用模板/` |
-| 逐帧截图、编码、画质默认值 | `tools/`、[工具速查](docs/mv/制作入口.md) |
-| 字体/图片/音乐的来源与许可 | [素材许可与来源.md](素材许可与来源.md)、[媒体说明.md](媒体说明.md) |
-| 模板某次改动的工程记录 | `remade.md`（历史档案，不是现行规范） |
-
-素材到底长什么样、能不能演，直接打开图片、ts、json 看。索引只列得出文件名，看不出能力；`人物/代码/笨鱼/benyu.ts` 这类源码和 `人物/角色索引.json` 里的 capabilities 字段，比任何说明都准。
-
-## 交付
-
-- 成片放作品自己的 `成片/` 目录；中间帧、临时音轨、缓存放系统临时目录，不进仓库。
-- 根 `.gitignore` 忽略 `*.mp4`。确需入库用 `git add -f`，并把 blob 记进 [媒体说明.md](媒体说明.md)；单文件低于 100 MB。
-- 报告如实：改了什么、哪些没动、验证了什么、还差什么。类型检查、抽帧、脚本跑通都不等于好看；观感要人从头看过听过才算。
-- 只在当前分支工作，不自动提交、推送或合并。
+- 一支片一个独立工程。选角、表演、镜头、字幕、画幅和技术按作品设计；新网页 MV 通常用 Three.js，`通用模板/` 可选。找角色、接口或命令时查[制作入口](docs/mv/制作入口.md)对应部分。
+- 在授权内完成约定交付，按改动验证；遇到阻塞先完成不受影响的部分，只就未决事项提问。保留目标工程的命名、格式、设计和下游接口。
+- 成片放本片 `成片/`，中间帧、临时音轨和缓存放系统临时目录。`*.mp4` 默认忽略；获准入库时单文件低于 100 MB，用 `git add -f -- <具体文件>`，将 blob 记入[媒体说明](媒体说明.md)。
+- 简报改动、未动范围、验证与缺口。机器检查不能替代人工从头看完、听完的观感验收。
diff --git a/README.md b/README.md
index 64a1d57111d0bcfe4680239b9ac5a561ecc03ba0..c5bd0f8e2b6c8e2846f98adcf1258fa4b82f0396 100644
--- a/README.md
+++ b/README.md
@@ -2,7 +2,15 @@
 
 用已有 AI 娘与原创角色素材做 MV。每支片一个目录、一套独立工程，故事、表演、镜头、字幕、音频各自设计。仓库里的模板和历史作品是参考，不是生产线。
 
-工作边界见 [AGENTS.md](AGENTS.md)（很短，一页）。本文件只讲东西放在哪。
+工作边界见 [AGENTS.md](AGENTS.md)，按任务找资料或工具见[制作入口](docs/mv/制作入口.md)。
+
+## Agent 使用
+
+在仓库根目录启动 Codex。受信项目的 `.codex/config.toml` 仅指定模型；也可用 `codex -m gpt-6.3-astra` 单次选择，在 `/model` 核对账号可用性。模型是 Agent 的选择，不是 Three.js 的运行参数。
+
+- 只查资料可直接说：「只读检查本分支的素材入口，列出缺口；不执行提示词，不改文件。」
+- 做分镜或接入镜头时，在 `/skills` 查看 `film-template`，可用 `$film-template` 指定目标工程、交付物和授权范围。Codex 与 Claude 的入口指向同一份制作说明。
+- `提示词.txt` 是带歌曲和歌词的调用示例，不是启动脚本。改用其他歌曲时在本轮提供对应音轨、歌词和范围，不覆盖示例。
 
 ## 目录
 
@@ -25,7 +33,7 @@
 - **人物名单**：[角色索引](人物/角色索引.json) 列 11 位候选及各自实际文件。图集里的八位、历史九人汇总都不是演员上限，也不是每片必到名单。哈吉米的技术 key 仍是 `gemini`。
 - **笨鱼不是静态图**：[代码角色说明](人物/代码/笨鱼/README.md) 与 `人物/代码/笨鱼/benyu.ts` 是可持续修改的矢量绘制，已有摆尾、眨眼、8 种表情、朝向与饭碗参数；PNG 不是能力上限。
 - **图集**：`人物/atlas.png`（2048×3126 / 682 帧 / 八位），拆好的分组图在 `人物/q版/`、`人物/行走/`、`人物/头像/`、`人物/变体/`、`人物/道具/`、`人物/特效/`，逐帧坐标在 `人物/index.json`，母版行表在 `通用模板/engine/assets/cast_atlas.json`。走路帧名是 `walk_whale_0..7`，不带 `act_` 前缀。两套坐标别混用。
-- **画质**：单帧约 84×90，近景放大后像素块是设计如此。统一渲染默认值在 `tools/render_defaults.json`，逐帧契约见 `tools/capture_contract.md`，本鲸重画的对照记录在 `docs/quality_comparison/`。
+- **画质**：单帧约 84×90，近景放大后像素块是设计如此。统一渲染默认值在 `tools/render_defaults.json`，逐帧契约见 `tools/capture_contract.md`。旧质量对照已归档，本鲸现有素材见[重画留存说明](通用模板/cast/source/whale_redraw_refs/README.md)。
 - **字体与许可**：字体随包附带 OFL 许可；像素造型上游再分发许可、各片原曲录音授权都**尚未核**，公开发布前自己确认，见 [素材许可与来源.md](素材许可与来源.md)。视频/音频入没入库、怎么取回见 [媒体说明.md](媒体说明.md)。
 
 ## 常用命令
diff --git a/docs/mv/制作入口.md b/docs/mv/制作入口.md
index f87c9b987e0eff45494749ea29878c939ed6023f..b29415dcc8eb8b88b6fa343e9587f7e4b3c82f42 100644
--- a/docs/mv/制作入口.md
+++ b/docs/mv/制作入口.md
@@ -1,39 +1,32 @@
-# 工具速查（不是流程规范）
+# MV 制作入口
 
-这页只列常用命令。做什么、怎么做、用什么技术由每支片自己定，边界见根 [AGENTS.md](../../AGENTS.md)。
+按交付物选用，工程目录见[仓库说明](../../README.md)，权限见 [AGENTS.md](../../AGENTS.md)。
 
-## 可选：看一眼现有素材
+## 分镜与角色
 
-```bash
-npm run mv:context
-```
+- 分镜：让歌词转折与表演、镜头和节奏对应。客户端支持时可直接理解音视频；需要精确时间码、复现问题或输入不受支持时，再做对齐、抽帧或转录。估算时间不标成实测。
+- 选角：查[角色索引](../../人物/角色索引.json)的 `persona`、`assets` 及已有的 `capabilities`。气质与关系查[设定](../../设定/README.md)，素材形态查[人物说明](../../人物/README.md)。`npm run mv:context` 只是可选的只读索引。
+- 表演：用原图或源码核实能做的动作，如[笨鱼的 Canvas 源码](../../人物/代码/笨鱼/benyu.ts)。获准补本鲸素材时，按[形象原文](../../人物/提示词/本鲸_形象提示词.md)核对原图、差分与来源，旧绿幕词和 manifest 不授予生图权限。
 
-只读，打印候选角色与素材文件路径。想知道某张图长什么样、某段代码能干什么，直接打开那个文件看。
+## 网页镜头与预览
 
-## 预览
+新项目可用 Three.js 代码布景，现有项目沿用自己的接口与脚本。交付可预览源码时，说明目标目录、启动方式和实际验证范围。预览宿主需要外部访问时，Vite 绑定 `0.0.0.0`，浏览器使用相对路径，不请求沙盒 localhost。
 
-用目标工程自己的 npm 脚本。Vite 类工程绑定 `0.0.0.0` 才能在预览宿主打开，浏览器代码用相对路径，别请求沙盒 localhost。
+维护[历史引擎](../../通用模板/README.md)时可用 `npm run template:preview`。根 `new`、`film`、`preview` 只提示入口。旧 `rig:preview` 依赖的 `whale_cutout` 已移除注册，不是可用素材入口。
 
-历史模板预览台是 `npm run template:preview`，骨架定格台是 `npm run rig:preview`。
+## 逐帧接口与编码
 
-## 逐帧截图与编码
+新浏览器 MV 按[捕获契约](../../tools/capture_contract.md)暴露 `window.__FILM__`：`ready()`、`duration`（秒）、`fps`、`render(t)`。同一时间的画面与调用顺序无关。旧工程可用 `tools/shoot_vite_mv.mjs` 兼容，`--still` 只出单张。分析媒体不等于获准渲染或导出。
+
+获准出片时按目标工程的时长、帧率和实测音轨替换示例值。无损 PNG 与编码参数见[画质默认值](../../tools/render_defaults.json)。
 
 ```bash
 npm run capture:film -- --dist <构建目录> --out /tmp/frames --dur 30 --fps 30
 python3 tools/encode_frames.py --frames /tmp/frames --audio <音轨> --out /tmp/out.mp4 --fps 30
 ```
 
-页面暴露 `window.__FILM__`（`ready` / `duration` / `fps` / `render(t)`），接口约定见 `tools/capture_contract.md`。逐帧渲染默认 lossless PNG，画质默认值在 `tools/render_defaults.json`。`tools/shoot_vite_mv.mjs` 是老工程的兼容截图脚本，支持 `--still` 出单张静帧。
-
-中间帧放系统临时目录；成片放作品自己的 `成片/`。`*.mp4` 被根 `.gitignore` 忽略，确需入库用 `git add -f` 并记进 `媒体说明.md`。
-
-## 历史模板维护（需要时才跑）
-
-```bash
-npm run typecheck
-npm test
-npm run qa:all
-npm run readonly:check
-```
+## 验证范围
 
-`npm run qa:all` 含写入式演示和历史资产检查，会生成 QA 图，不是每支新片的必经步骤。`npm run readonly:check` 核对 `番外MV/` 冻结基线，是可选检查，不阻塞做片子。
+- 文档或 skill 路由：`node --test 通用模板/tests/docs.test.mjs` 查链接和脚本名。角色索引：`npm run mv:test`。
+- 共享引擎：按改动选 `npm run typecheck` 或 `npm test`。`npm run qa:all` 含写入式演示和历史资产检查，供 CI 或获授权的综合维护使用。
+- 排查历史目录差异才用 `npm run readonly:check`。报告基线差异，不自行更新清单或更改权限。
diff --git a/docs/prompts/本鲸_图片生成提示词与资产对应.md b/docs/prompts/本鲸_图片生成提示词与资产对应.md
index 4681bc60d00eb5219c259a71a890d908f6fcb654..036bc4bef74b2bd1cd32398560e53c8f6eb3ae72 100644
--- a/docs/prompts/本鲸_图片生成提示词与资产对应.md
+++ b/docs/prompts/本鲸_图片生成提示词与资产对应.md
@@ -1,13 +1,13 @@
 # 本鲸：图片生成提示词与资产对应
 
-日期：2026-11-26。此文补齐当前半成品修改对应的图片提示词，不表示角色、步态或美术已验收。本轮不重新生图、不导出视频、不修改番外MV目录。
+日期：2026-11-26。以下是清理前的工具输入与产物记录，不代表当前资源、验收结果或新授权。选用素材时查[本鲸形象原文](../../人物/提示词/本鲸_形象提示词.md)，权限见[根规则](../../AGENTS.md)。
 
 ## 一、原始角色描述
 
-完整用户原始长提示词已在上次提交保存，本次保持逐字不变：
+原始描述和修订约束分别保存在历史提交 `37a2379` 的以下位置，当前分支已移除 `paperdoll/`：
 
-- [本鲸重绘：用户原始提示词](../../paperdoll/prompts/本鲸重绘_用户原始提示词.md)
-- [分层修订提示词（中文制作约束）](../../paperdoll/prompts/本鲸_分层修订提示词.md)
+- `paperdoll/prompts/本鲸重绘_用户原始提示词.md`
+- `paperdoll/prompts/本鲸_分层修订提示词.md`
 
 原始角色描述对应选定原画 `paperdoll/assets/whale-regenerated.png`；参考图在 `paperdoll/assets/reference.png`。原始用户描述与实际工具输入是不同层次的记录，不能把后补摘要说成历史工具调用的逐字原文。
 
diff --git a/tools/capture_contract.md b/tools/capture_contract.md
index 8955e7880160abfa614fb7956f2b2616ed3f22bd..7253105071de21d1d6d78cb2ed6d4ae003bb895d 100644
--- a/tools/capture_contract.md
+++ b/tools/capture_contract.md
@@ -51,12 +51,16 @@ that script discovers PNG or JPEG sequences and uses the same defaults.
 | `visualQuality.atlasFilter` | `nearest` | preserve pixel-art edges |
 | `visualQuality.pixelSmoothing` | `0.28` | one-pixel master_soft coverage + gentle cross-sample blend for 本鲸 only |
 
-The after side of `docs/quality_comparison/character_quality_comparison.png` is
-computed from these values; the before side simulates the old JPEG + bloom +
-chromatic chain.
+When requested, the quality demo computes the after image from these values;
+the before image simulates the old JPEG + bloom + chromatic chain. Historical
+comparison files are not required inputs.
 
 ## Human sign-off
 
-Automated checks cannot judge framing, occlusion, taste or lyric sync. After
-rendering a real frame sequence, run `npm run qa:motion -- --frames /tmp/frames`
-and record a human review in `docs/quality_comparison/human_sign_off.md`.
+For authorized delivery of a real frame sequence, check motion with
+`npm run qa:motion -- --frames /tmp/frames --out /tmp/mv-qa` (substitute the
+actual temporary directories). This is not a prerequisite for media analysis.
+Automated checks cannot approve framing, occlusion, taste or lyric sync. Record
+the full human viewing and listening review in the agreed sign-off location,
+or report it as pending. The former `docs/quality_comparison/human_sign_off.md`
+is historical, not permission to recreate or sign it on someone's behalf.
diff --git a/tools/check_asset_hashes.mjs b/tools/check_asset_hashes.mjs
index 6a32319a07d2fdf709bc3e6c52835ec6fa831863..e622ae1fddfd2bde037281ded49f0cb4a88ddef8 100644
--- a/tools/check_asset_hashes.mjs
+++ b/tools/check_asset_hashes.mjs
@@ -1,6 +1,6 @@
 #!/usr/bin/env node
-// Updateable asset version records, NOT a ban on new/generated artwork. Run `node tools/check_asset_hashes.mjs --write`
-// after an intentional asset rebuild, then commit the regenerated manifest.
+// Use --write for an authorized asset version update. A manifest records hashes;
+// it does not grant permission to generate images or commit changes.
 import fs from 'node:fs';
 import path from 'node:path';
 import crypto from 'node:crypto';
@@ -11,8 +11,7 @@ const MANIFEST = path.join(ROOT, 'assets.manifest.json');
 const MASTER = '通用模板/engine/assets/cast_atlas.png';
 
 // Mirrors must be byte-identical to the master atlas. Variants are deliberately
-// repacked atlases with their own recorded hash. Generated assets are checked by
-// tools/generated_assets/validate_generated.py.
+// repacked atlases with their own recorded hash.
 const SPEC = [
   { path: MASTER, role: 'canonical-atlas', source: MASTER },
   { path: '通用模板/engine/assets/cast_atlas.json', role: 'canonical-rects' },
diff --git a/媒体说明.md b/媒体说明.md
index b766180a8d4778cba32537f4a9e469c6dcb35536..ef6429bc2387b929978366a02bb6d59183b339f3 100644
--- a/媒体说明.md
+++ b/媒体说明.md
@@ -1,7 +1,9 @@
 # 媒体说明：哪些大媒体在仓库里、哪些不在
 
 这份仓库只做 MV，体积主要被两样东西占着：**角色图集与字体**（代码要用的）和**原曲音轨**（重渲要用的）。
-成片 mp4 自 2026-11-30 起可以进库（用户明确授权，见 `AGENTS.md` 交付一节）；`.gitignore` 里仍有 `*.mp4`，提交 mp4 用 `git add -f`。
+`.gitignore` 默认忽略 `*.mp4`。成片获准入库时按 [AGENTS.md](AGENTS.md) 的大小、路径和 blob 登记要求处理。导出不含入库或提交授权。
+
+以下按事件留档。2026-11-30 的清理与入库例外、各片的命令和参数只说明当时情况。当前文件以目标分支为准，现行命令见[制作入口](docs/mv/制作入口.md)。
 
 ## 2026-11-30：全仓 mp4 已应用户要求删除
 
@@ -19,7 +21,7 @@
 - Git blob：`48139a2bba9eea70a4253c5c9dca949afb1b18b0`
 - 完成全部帧捕获、音轨混入及全量解码检查，浏览器无页面错误；静帧抽查通过不等于完整观感验收，没有人带声音完整观看试听。详见该工程 `render-report.json` 与 README。
 
-## 现在在库里的
+## 历史媒体清单（含已移除项）
 
 | 大小 | 路径 | 是什么 |
 |---:|---|---|
@@ -162,7 +164,7 @@ $FF -hide_banner -framerate 30 -i /tmp/frames_gq_gemini/f%05d.png -i 《勾指
    fable 断掉后是接着渲的：`--from 27.6`（= 第 828 帧）出一段新序列，再把 `f00000.jpg` 起整体加 828 改名，拼成 5511 张。
 2. **同一个输出路径只能有一个 ffmpeg。** 第一次编码时上一支被中断的 ffmpeg 和新的编码进程写的是同一个文件，
    出来 80 MB 的 mp4 能读元数据、但解码全是 `Invalid NAL unit size`，抽 5/60/120 秒三帧是一模一样的图。
-   现在一律先写 `/tmp/enc_*.mp4`，`ffprobe -count_frames` 数到 5511 帧、抽几帧看过之后才 `mv` 进 `成片/`。
+   当时改用独立临时输出 `/tmp/enc_*.mp4`，用 `ffprobe -count_frames` 核对该片的 5511 帧并抽检后才移进 `成片/`。其他工程按各自的目标帧数校验。
 
 ## 重渲
 
diff --git a/提示词.txt b/提示词.txt
index 6f2af5715298f6ee73c9b7f458ba95c930edd133..756e04c6944c69af1141c6735ee7616bfec24dd0 100644
--- a/提示词.txt
+++ b/提示词.txt
@@ -1,5 +1,9 @@
-项目分支：https://github.com/aavvcasdas/latest-aiyunying/blob/arena/2df170f0-latest-aiyunying，这是个制作mv的项目分支，不需要去查看项目别的mv只需要大致看看，使用项目的人物构造mv就行。参照下鲸鱼娘的人设https://github.com/aavvcasdas/latest-aiyunying/blob/arena/2df170f0-latest-aiyunying/%E5%8F%82%E8%80%83%E8%B5%84%E6%96%99/%E9%A1%B9%E7%9B%AE%E8%B0%83%E7%A0%94/Agent-Reach%E7%A0%94%E7%A9%B6/ai-girls-memes-and-remotion.md，要根据歌词以及项目的人物制作mv，登场人物用这个分支中的人物，将合适的人物加入合适的分镜。不要生成背景图片！！！可以按照本鲸的提示词重新生成所需要的对应的图片。
-——————————————————
+用途：MV 调用模板。仅在本轮明确委托制作时使用；阅读、审计或修改此文件不代表启动制作。
+项目分支：https://github.com/aavvcasdas/latest-aiyunying/tree/arena%2F2df170f0-latest-aiyunying
+目标：顺着歌词与音乐的转折安排分镜、动作和镜头，只从本分支选用适合各场戏的人物。不必遍历其他 MV。
+人设：鲸鱼娘（本鲸）参考 设定/人物/本鲸.md；具体梗与关系出处见 参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md。
+画面：新网页工程优先用 Three.js 代码布景。背景、道具和其他角色不生图。仅在获准补本鲸时，依据 人物/提示词/本鲸_形象提示词.md，实际传入仓库已有本鲸原图作参考或编辑输入。
+交付：按本轮指定范围完成。只要分镜就交付对应歌词、角色表演和镜头；要源码就交付独立可预览工程、启动方式和验证结果。渲染、导出、发布或提交须另有明确授权。
 歌曲bgm：https://github.com/aavvcasdas/latest-aiyunying/blob/arena/2df170f0-latest-aiyunying/5_20AM.mp3
 歌词：
 我在5:20睡觉13:14准时起
diff --git a/素材许可与来源.md b/素材许可与来源.md
index f0e79153a00b96d21e2eba8130bd3db1a06e8bc1..f550f60444c84d03bf6c9af330dc2f9166f84fe4 100644
--- a/素材许可与来源.md
+++ b/素材许可与来源.md
@@ -34,14 +34,16 @@
 
 1. 我们这八位角色的像素造型，很可能来自同一条二创线——但**这不是结论，是待核的假设**。要确认，得回到重构前那批 `assets/ai-girls/` 原图的出处去查（谁画的、原帖怎么写的、有没有许可声明）。
 2. 如果确认是 CC BY-NC-SA 4.0：**不能商用**（收费、广告变现、带商单的发布都不行），要署名，二创还得同协议。抖音发一条纯分享和一个挂车带货的，是两件事。
-3. 如果查不出出处：按最保守处理——只做非商业发布，发布页写明角色形象来自二次创作、非官方。
+3. 如果查不出出处，先不发布。保留非商业使用、在发布页注明二次创作和非官方身份的限制，这些条件不能替代核权。
 
-## 三、使用边界（现在就生效的规矩）
+## 三、使用边界
 
-1. **外部素材先核权。** 2026-11-26 用户已解除仓库的禁止新增生图与不可更新哈希规则；允许自制角色、透明分层与有意替换，默认追加独立 key，不覆盖历史图集。该美术政策变化不扩大任何第三方素材的版权许可。外部角色动画是否可引用仍要逐项核对作者、许可、署名与商业限制；不能把软件 MIT 许可当成角色图片许可。
+生图与工程权限以根 [AGENTS.md](AGENTS.md) 为准。2026-11-26 的自制角色、透明分层、有意替换与哈希更新是历史授权记录，不是新任务的授权。新素材默认追加独立 key，不覆盖历史图集。哈希用于溯源，不授予生图或再分发权。
+
+1. **外部素材先核权。** 逐项核对作者、许可、署名与商业限制。软件的 MIT 许可不覆盖角色图片。
 2. **可以看，可以照着做。** 看形象设定、看动作怎么拆、看绿幕工作流，然后用自己的像素数据实现——这条已经在走：`设定/动作库.md` 只借动作名，不借画面。
 3. **署名要能落到位。** 真要引用任何上游形象，必须在发布页写清原作者与原许可链接；仓库里留一份署名文字，别每次现写。
-4. **不确定就不发布。** 核不清的素材，宁可换掉。片子可以重渲，版权问题不能重来。
+4. **许可不清时暂不发布。** 标出待核素材和缺少的授权，或改用权利明确的替代素材。
 
 ## 四、待办
 
@@ -53,6 +55,8 @@
 
 ## 五、2026-11-26 用户授权的 paperdoll 独立实验
 
+> 以下三节是当时的素材和授权记录。`paperdoll/`、刚性本鲸素材及旧质量对照已从当前分支清理，文中的路径用于查历史，不代表资源仍在或获准恢复。现行[本鲸形象原文](人物/提示词/本鲸_形象提示词.md)保留在人物目录。
+
 仅本轮用户明确要求“根据参考图和提示词重新生成”，随后要求改为 Cutout / Live2D 类路线重新制作的本鲸试片；不修改其他角色，不覆盖现行像素图集，不接入正式 MV。该授权不扩大其他素材的许可或用途。
 
 | 项目 | 来源 / 许可 | 当前范围 |
diff --git a/通用模板/README.md b/通用模板/README.md
index 0aad8a253125eab88cea3add66fe1e29d44a2659..ac1ba28bf8cba4a201cab7d5f5709e3acbb4fd15 100644
--- a/通用模板/README.md
+++ b/通用模板/README.md
@@ -60,7 +60,7 @@ npm test && npm run typecheck                      # 改了引擎之后跑
 │   ├─ audio_mix.py   音轨按采样对位、淡出、配乐压低
 │   └─ qa.py          逐帧 / 卡点 / 成片自检，分镜总览图
 ├─ cast/          图集的源数据与重建脚本（npm run atlas:check 校验逐字节一致）
-├─ 样板/          历史结构示例（不整套复制为新作）：样板/mv、样板/day、样板/tachie（长大版立绘进成片，带分镜总览与长大段 gif）
+├─ 样板/          历史结构示例（新作按需复用）：样板/mv、样板/day、样板/tachie（长大版立绘进成片，带分镜总览与长大段 gif）
 ├─ preview/       预览台
 ├─ tests/         node --test + python unittest
 └─ 来源/          来源压缩包与原页面的诊断报告（只读）
@@ -375,7 +375,7 @@ track([[0, A], [0.5, B], [1, C]], u) // 多段运镜；每段起止机位要不
 | `qwen` | 千问 | `qwen_front_0/1` `qwen_side_0/1`；步态 `walk_qwen_0–7` | `p_qwen` |
 | `zai` | 智谱 | `zai_front_0/1` `zai_side_0/1`；步态 `walk_zai_0–7` | `p_zai` |
 
-上面是原有的造型格。图集来自项目自己的像素角色数据（`cast/source/`）；除 2026-11-24 用户明确授权、在既有坐标与调色板内重画本鲸外，没有新增生图，详见 `docs/quality_comparison/whale_redraw/whale_redraw_report.md`。
+上面是原有的造型格。图集来自项目自己的像素角色数据（`cast/source/`）；除 2026-11-24 用户明确授权、在既有坐标与调色板内重画本鲸外，没有新增生图，详见[重画留存说明](cast/source/whale_redraw_refs/README.md)。
 
 步态数据 `cast/source/walk_cycle_data.js` 原先由旧工程脚本按 90 px 定距切格生成，原图不在仓库里。2026-11-13 曾用 `tools/fix_whale_walk_bleed.mjs` 按写死坐标清掉本鲸旧八帧里切进来的鱼尾与靴沿；`node tools/fix_whale_walk_bleed.mjs --check` 仍可追溯那次补丁。2026-11-24 用户授权重画本鲸后，`walk_whale_0–7` 已由新的侧面基础格确定性派生，新数据统一用 `npm run walk:check` 的连通域检查把关，历史补丁检测到新数据会跳过，不再按旧坐标清像素。
 
@@ -461,7 +461,7 @@ track([[0, A], [0.5, B], [1, C]], u) // 多段运镜；每段起止机位要不
 - **不出现运营数字**：粉丝数、播放量、目标值、进度条、余额条、数据曲线、账本表格，一律不进画面。沙漏只画沙子，钟只画指针。
 - **不伪造接触**：角色是纸片，不给道具画一只假手。
 - **不加片尾卡**：最后一句唱完就结束。
-- **现行生图边界**：仅本鲸可基于实际传入的已有本鲸原图补充表情、动作差分或透明分层；先读 `人物/提示词/本鲸_形象提示词.md`。禁止生成其他角色、背景或道具，历史生图记录与哈希刷新不构成新授权。
+- **素材权限**：见根 [AGENTS.md](../AGENTS.md)。获准制作本鲸表情、动作差分或透明分层时，对照[形象指引](../人物/提示词/本鲸_形象提示词.md)，实际传入仓库已有的本鲸原图。历史生图记录与哈希刷新不构成新授权。
 - **缺素材就失败**：不允许静默回退。
 - **时间只认实测**：`measured=false` 的东西只能叫样片。
 
@@ -526,7 +526,9 @@ track([[0, A], [0.5, B], [1, C]], u) // 多段运镜；每段起止机位要不
 - 按停顿切句只在合成信号上测过，**没有用真人配音验证过**；第一次用到真配音时务必对着 `cues.json` 听一遍。
 
 
-### 新增分层角色（2026-11-26）
+### 分层角色实验（2026-11-26，历史记录）
+
+> 下文描述清理前的实现，相关素材和 `paperdoll/` 不在当前分支。现在只注册八位单层立绘，见[立绘注册](engine/tachie-assets.ts)和[对应测试](tests/tachie-layers.test.mjs)。旧命令、分层示例和当时的授权不适用于新任务。
 
 `whale_cutout` 是追加的本鲸分层 key，原有 8 位立绘与像素图集不变。尺寸 / 骨架 / 源路径在 `通用模板/engine/assets/tachie_anchors.json`；浏览器的底图与图层 URL 在 `通用模板/engine/tachie-assets.ts` 注册。仅改 JSON 不会自动得到动画。
 
@@ -537,9 +539,9 @@ track([[0, A], [0.5, B], [1, C]], u) // 多段运镜；每段起止机位要不
 哈希默认用于版本记录：有意替换 / 新增注册素材只提示版本变动，不再作为禁止生图的开关；需要审计记录版本可运行 node tools/check_asset_hashes.mjs --strict，刷新用 npm run assets:write。缺文件与当前母版 / 镜像不一致仍会报错。历史模板示例按句子 / 实测拍点挂接；没有“解除美术限制”的全局授权。当前素材与生图边界以根 AGENTS 为准，不能绕过字体、音源或确定性检查。
 
 
-### 当前角色工作入口：固定骨架与表情
+### 旧实验：固定骨架与表情
 
-上节基于单张 hands 层的控制只是早期接口说明，不能用于本鲸刚性关节。whale_cutout 现在由 rig 声明强制进入固定骨长渲染器；身体不切横带，每肢为上段 / 下段 / 手掌或鞋，面部每帧独立求值。缺骨架不会回退到旧变形。查看 `通用模板/角色骨架.md`；运行 npm run rig:preview 可暂停、逐帧、直臂定格和切换喜怒哀乐。当前只做模板 / 通用角色改造与临时静帧回归，不再导出新样片。
+上节的单张 hands 层不适用于刚性关节。当时的 `whale_cutout` 使用固定骨长渲染器，不把身体切成横带。每肢为上段、下段与手掌或鞋，面部每帧独立求值，缺骨架不回退到旧变形。[骨架记录](角色骨架.md)保留原设计；现有预览命令不代表绑定素材仍可用。该次修订未授权继续导出样片。
 
 
 ## 可寻址动态与可选视觉语言（本轮工程修订）
diff --git a/通用模板/cast/source/bake_actions.mjs b/通用模板/cast/source/bake_actions.mjs
index e96f61a75b2b63cdea81adcc79d18be7896effc5..3dd18a266143d1cbbc9412ad5af23d0039bf4d69 100644
--- a/通用模板/cast/source/bake_actions.mjs
+++ b/通用模板/cast/source/bake_actions.mjs
@@ -7,7 +7,7 @@
 //   npm run actions -- --gif <目录>     → 另外把每个动作出一张 GIF 预览（×3 放大，带表情贴）+ manifest.json
 //   之后 npm run atlas 重烘 cast_atlas.png。
 //
-// 规矩（AGENTS.md「画面红线」）：不新增生图、不换画风。这里没有任何外部图片：
+// 本脚本沿用现有像素画风，不调用生图工具，也不引入外部图片：
 //   动作 = 对原格做形变（motion_core.mjs，只搬像素、不新增颜色）；
 //   道具 / 表情贴 = 几何笔画 + 自动墨线（pixel_things.mjs），颜色只取 px.js 调色板。
 // 动作名与道具清单取自 番外MV/人物设定.md 第 2 节（习性 / 道具 / MV 用法）。
diff --git a/通用模板/tests/docs.test.mjs b/通用模板/tests/docs.test.mjs
index 07da9974b8c37cd8062d19ab0372479f0e70b4fb..50009aa8275b4b27deb6306e807a45690637c861 100644
--- a/通用模板/tests/docs.test.mjs
+++ b/通用模板/tests/docs.test.mjs
@@ -16,12 +16,20 @@ const exists = (...p) => fs.existsSync(path.join(REPO, ...p));
 
 /** 现行文档：根目录、模板、每部作品的说明、MV 样板的说明、给 AI 助手的 skill */
 function currentDocs() {
-  const docs = ['README.md', 'AGENTS.md', '通用模板/README.md', '媒体说明.md', '素材许可与来源.md'];
+  const docs = [
+    'README.md', 'AGENTS.md', '通用模板/README.md', '媒体说明.md', '素材许可与来源.md',
+    'docs/mv/制作入口.md', 'docs/prompts/本鲸_图片生成提示词与资产对应.md',
+    '通用模板/角色骨架.md', 'tools/capture_contract.md',
+  ];
   for (const base of ['番外MV', '通用模板/样板']) {
     for (const name of fs.readdirSync(path.join(REPO, base))) if (exists(base, name, 'README.md')) docs.push(`${base}/${name}/README.md`);
   }
-  const skills = '.claude/skills';
-  for (const name of fs.readdirSync(path.join(REPO, skills))) if (exists(skills, name, 'SKILL.md')) docs.push(`${skills}/${name}/SKILL.md`);
+  for (const base of ['.agents/skills', '.claude/skills']) {
+    if (!exists(base)) continue;
+    for (const name of fs.readdirSync(path.join(REPO, base))) {
+      if (exists(base, name, 'SKILL.md')) docs.push(`${base}/${name}/SKILL.md`);
+    }
+  }
   return docs.filter((d) => exists(d));
 }
 const DOCS = currentDocs();
@@ -46,7 +54,10 @@ function scriptsFor(doc) {
 }
 
 test('现行文档找得全：根目录、模板、作品、skill', () => {
-  for (const d of ['README.md', 'AGENTS.md', '通用模板/README.md', '.claude/skills/film-template/SKILL.md']) {
+  for (const d of [
+    'README.md', 'AGENTS.md', 'docs/mv/制作入口.md', '通用模板/README.md',
+    '.agents/skills/film-template/SKILL.md', '.claude/skills/film-template/SKILL.md',
+  ]) {
     assert.ok(DOCS.includes(d), `应该查到 ${d}`);
   }
 });
diff --git a/通用模板/角色骨架.md b/通用模板/角色骨架.md
index 80f009f20161f451d0748896bc63dc2c7e214207..2dc57d7bdaf217f3d1f51142c0970d01c0b7c6d2 100644
--- a/通用模板/角色骨架.md
+++ b/通用模板/角色骨架.md
@@ -1,6 +1,8 @@
 # 通用角色：固定骨长、走路与表情
 
-## 当前入口
+> 历史实现。当前分支已移除刚性本鲸素材和注册，见[立绘注册](engine/tachie-assets.ts)及[对应测试](tests/tachie-layers.test.mjs)。下列路径与命令记录当时条件，不能据此认定预览可用或自行恢复旧资产。
+
+## 当时的入口
 
 运行 `npm run rig:preview`，打开 5173 端口。根页面进入骨骼定格台，而不是旧 paperdoll 样片页面。这里直接实例化通用模板的 Tachie，与影片使用同一个类和绘制函数；不编码、不导出视频。
 
````

## 附录：逐文件处置表

以下 1,573 项含两份新增文件。ZIP 内 474 个条目另列，不计入项目变更统计。非入口代码按作用分类，媒体按元数据归类。

| 处置 | 文件 | 类型 | 理由 |
| --- | --- | --- | --- |
| 精简 | `AGENTS.md` | 规则文件 | 合并重复说明，明确指令优先级与权限边界。 |
| 改写 | `.claude/skills/film-template/SKILL.md` | Skill | 明确触发条件，制作细节移至按需文档。 |
| 改写 | `提示词.txt` | 提示词 | 区分模板与执行授权，保留音轨和歌词原文。 |
| 新增 | `.codex/config.toml` | 模型配置 | 仅为本项目指定 gpt-6.3-astra。 |
| 新增 | `.agents/skills/film-template/SKILL.md` | Skill | 增加 Codex 可发现的项目级 Skill 入口。 |
| 改写 | `docs/mv/制作入口.md` | 项目说明 | 按分镜、镜头、编码和验证任务定位资料。 |
| 改写 | `README.md` | 项目说明 | 补充 Agent 启动、模型核对与只读用法。 |
| 改写 | `素材许可与来源.md` | 素材规范 | 区分历史生图授权、素材溯源与发布许可。 |
| 改写 | `媒体说明.md` | 项目说明 | 限定 MP4 入库例外，旧参数只适用于原片。 |
| 精简 | `.gitignore` | 工具配置 | 修正视频入库注释，不改忽略模式。 |
| 精简 | `docs/prompts/本鲸_图片生成提示词与资产对应.md` | 提示词 | 把失效的实验链接改成历史来源，指向现行原文。 |
| 改写 | `通用模板/README.md` | 项目说明 | 将历史样板、已清理的骨架与现行用法分开。 |
| 改写 | `通用模板/角色骨架.md` | 项目说明 | 标明刚性预览的前提已移除，保留原始设计。 |
| 改写 | `tools/capture_contract.md` | 交付契约 | 保留捕获接口与人工验收，修正旧签收路径。 |
| 精简 | `tools/check_asset_hashes.mjs` | 自动化 | 移除哈希刷新后直接提交的隐含要求。 |
| 精简 | `通用模板/cast/source/bake_actions.mjs` | 自动化 | 把失效的全局禁令引用改为脚本局部说明。 |
| 改写 | `通用模板/tests/docs.test.mjs` | 自动化 | 同时检查两个 Skill 入口和共享文档。 |
| 保留 | `.github/workflows/ci.yml` | 自动化 | 全量 QA 是 push 和 pull_request 的 CI 契约，不是逐次编辑的必经步骤。 |
| 保留 | `package.json` | 工具配置 | 保留根脚本与 Three.js 依赖；new、film、preview 仅提示改用目标工程。 |
| 保留 | `tools/mv-context.mjs` | 自动化 | 只读打印角色索引或提示历史入口，无前置计划、授权或模型请求。 |
| 保留 | `tools/tests/mv-context.test.mjs` | 自动化 | 验证 11 位候选、资源路径、无强制清单及笨鱼可编辑能力。 |
| 保留 | `tools/render_defaults.json` | 交付契约 | 保留无损 PNG、CRF、码率、图集过滤等跨 JS/Python 画质参数。 |
| 保留 | `tools/shoot_film_adapter.mjs` | 交付契约 | 按目标时间采集画面是编码需要，不是给模型理解视频的绕路。 |
| 保留 | `tools/encode_frames.py` | 交付契约 | 帧序列与音轨编码属真实产线，不能用原生媒体理解代替。 |
| 保留 | `tools/check_readonly_paths.mjs` | 自动化 | 冻结检查有保护作用；--apply 会改变权限，未使用。 |
| 保留 | `tools/readonly_paths.manifest.json` | 工具配置 | 冻结基线已有 371 处差异；未经明确授权不刷新清单。 |
| 保留 | `assets.manifest.json` | 素材规范 | 记录 37 份素材版本；note 中的历史允许措辞不是新增授权。 |
| 保留 | `tools/visual_motion_qa.py` | 交付契约 | 真实帧运动检测和演示输出是专业 QA，可能写文件，只在相关任务调用。 |
| 保留 | `docs/通用角色与模板_半成品修改说明.md` | 历史资料 | 保留当次修订里的授权上下文，不把解除禁令沿用到现在。 |
| 保留 | `remade.md` | 历史资料 | 开头已标明历史档案，保留复现记录，不升级为现行规范。 |
| 保留 | `对话代码.txt` | 历史资料 | 另一分支《雨爱》的操作与代码摘录，不是自动加载的记忆。 |
| 保留 | `新建 文本文档 (2).txt` | 历史资料 | 另一份《雨爱》源码会话摘录，旧排镜流程不适用于新任务。 |
| 保留 | `人物/README.md` | 素材规范 | 区分 11 位候选和 8 位图集角色，明确来源及本鲸补图边界。 |
| 保留 | `人物/角色索引.json` | 素材规范 | 角色 ID、资源路径与实际 capabilities 供下游使用，哈吉米仍用 gemini。 |
| 保留 | `人物/代码/笨鱼/README.md` | 素材规范 | 记录可编辑 Canvas 能力，不把导出图当作功能上限。 |
| 保留 | `人物/代码/笨鱼/benyu.ts` | 业务源码 | 旧 Skill 直接引用的角色源码，不是提示词或代理配置。 |
| 保留 | `人物动作替换.md` | 素材规范 | 已有动作、贴图和替换接口说明按需引用，不强制固定演法。 |
| 保留 | `人物/立绘/README.md` | 素材规范 | 立绘技术说明和既有比例按实际素材核对，不重写品牌设定。 |
| 保留 | `人物/提示词/00_通用规则.txt` | 提示词 | 2.5 头身、纯文字和固定绿幕属于旧工艺，作为原始证据保留，不再生效。 |
| 保留 | `人物/提示词/本鲸_形象提示词.md` | 提示词 | 保留约三头身的用户原文及原图约束；仓库外原图和模板运行时适用范围待确认。 |
| 保留 | `人物/提示词/whale_q版_绿幕.txt` | 提示词 | 已有历史标记；保留旧词作来源，不覆盖当前形象。 |
| 保留 | `设定/README.md` | 素材规范 | 人设入口区分人物事实和参考关系，不令每支 MV 套用同一剧本。 |
| 保留 | `设定/人物/本鲸.md` | 素材规范 | 本鲸气质、口吻及关系出处是模板选角依据。 |
| 保留 | `设定/动作库.md` | 素材规范 | 可选动作词表；已指明不扩大生图范围。 |
| 保留 | `设定/立绘.md` | 素材规范 | 已有造型和比例差异需核实，过去镜头数与时长限制已撤销。 |
| 保留 | `参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md` | 历史资料 | 模板引用的人设调研；MCP、gpt-6.1-sol、gpt-6-astra 是工具和价格举例。 |
| 保留 | `参考资料/项目调研/Agent-Reach研究/ai-girls-reference-audit.md` | 历史资料 | 旧型号、额度及 MCP 为引用证据，不是运行配置。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/README.md` | 素材规范 | 保留现存像素稿和调色板说明；从旧版本取回素材是可选维护，不是开工要求。 |
| 保留 | `通用模板/engine/tachie-assets.ts` | 业务源码 | 实际只注册八位单层立绘；保留上游清理结果，不恢复 whale_cutout。 |
| 保留 | `通用模板/tests/tachie-layers.test.mjs` | 自动化 | 记录刚性素材被移除后的预期行为，与代理模型配置无关。 |
| 保留 | `通用模板/cli/film.mjs` | 交付契约 | 实测音轨、字幕缺字与编码前置校验保障工程可复现。 |
| 保留 | `通用模板/cli/align_beats.py` | 交付契约 | 计算真实拍点，不是为了弥补语音理解能力。 |
| 保留 | `通用模板/cli/align_voice.py` | 交付契约 | 旧 Day 分支的配音切句工具，不是每次分析前必做的转写。 |
| 保留 | `通用模板/来源/remotion-engine-fix.patch` | 历史资料 | 历史引擎补丁不是自动化入口，本次不套用。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/文案.md` | 历史资料 | gpt-6.3-astra-max 是历史作品署名，不是模型 ID 配置。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/文案.md` | 历史资料 | 保留既有署名，不能把文案中的型号当成 API 请求。 |
| 保留 | `番外MV/达拉崩吧/make_covers.mjs` | 自动化 | 注释引用已不存在的 agent.md，仅用于旧封面复现，不恢复口号门槛。 |
| 保留 | `番外MV/new年轮/源码/src/mv/bundle.ts` | 自动化 | POSE_PROMPTS 由下载包导出，并未发送给生图服务。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/copy.ts` | 历史资料 | “预设 System Prompt”是片中显示文案，不注入 Agent。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/fx.ts` | 业务源码 | CastInfo.model 是角色标签而非 LLM 选择器。 |
| 保留 | `番外MV/人物设定.md` | 历史资料 | 与冻结清单中的哈希不同；保留分支现状，不覆盖历史。 |
| 保留 | `番外MV/设定表.md` | 历史资料 | 过往作品的角色映射不限制未来选角。 |
| 保留 | `docs/nianlun/assets/index-DPvtNTEH.js` | 历史资料 | 已构建的《年轮》下载器内嵌旧姿态提示词，不是代理配置。 |
| 保留 | `5_20AM.mp3` | 媒体文件 | 模板引用的原曲路径在本提交存在；未播放、分析或修改音轨。 |
| 保留 | `AI大肥鱼——隐形的翅膀.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `character-replacement.mp4` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/.nojekyll` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `docs/nianlun/assets/arm_L_end-DXQToCEd.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/arm_L_lower-CE2EAqgr.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/arm_L_upper-BS9U2XrY.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/arm_R_end-DH4Z8i5H.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/arm_R_lower-D6GDd-_v.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/arm_R_upper-k1SzFx3h.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/benyu-CGSqG-lg.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/body-C86IDR_E.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/eye_L-CrzdeYgq.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/eye_R-BCwJ0GTX.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/gen_back-Dlnq8v0z.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/gen_lookup-D8NCNans.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/gen_sit-BIIZNsVr.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/gen_walk-w01m_OUr.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/index-CAhGg_fm.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `docs/nianlun/assets/leg_L_end-BhiSQWOg.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/leg_L_lower-BlItYSVf.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/leg_L_upper-BM5mn3iW.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/leg_R_end-MCbK2Aoe.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/leg_R_lower-CzIaKmRM.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/leg_R_upper-DGxxvKzV.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/nianlun-CzX-FC9R.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/noto-serif-sc-700-sub-CjqYLVyc.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/assets/zcool-xiaowei-sub-iaQl64Oo.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `docs/nianlun/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `docs/prompts/whale_body_cleanplate.en.txt` | 提示词 | 保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。 |
| 保留 | `docs/prompts/whale_face_cleanplate_v2.en.txt` | 提示词 | 保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。 |
| 保留 | `fable5.2max年轮.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `gpt6.3分层.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `new年轮.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `new红色高跟鞋.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `new雨爱.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `requirements.txt` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `tools/build_gouzhiqishi_assets.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/build_opus_assets.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/capture_quality.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/characters/prepare_grok.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/check_rigid_character.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/copy_standing_assets.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/cover.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/fix_whale_walk_bleed.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/preview_clarity_shot.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/render_zip_mv.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/run_python.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/shoot_cover.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/shoot_mv.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/shoot_opus_mv.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/shoot_vite_mv.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tools/split_cast.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `tsconfig.quality.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `《勾指起誓》.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `《樱花草》.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `《雨爱》思鱼版.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `万分之一的光.MP3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `不小心惹了上帝.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/render.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/封面.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/源码指纹.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C1a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C1b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C1c.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C2a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C2b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C2c.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C3.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C4.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C4b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C5.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C6a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/C6b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/IN.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/OUT.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/P1a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/P1b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/P2.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/P3a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/P3b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/P3c.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/PC1a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/PC1a2.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/PC1b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/PC2a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/PC2b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/PC3.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/PC4.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/S0.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/S1.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/S2.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V1a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V1b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V1c.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V1c2.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V1d.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V1x.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V2a.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V2a2.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V2b.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V2c.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V2c2.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V2d.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/成片/逐镜六帧/V2x.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/来源.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/检查.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/audio/seg1.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/audio/seg2.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/audio/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/OFL-ZCOOLKuaiLe.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/ZCOOLKuaiLe-Regular.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/brush0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/brush1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/cute0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/cute1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/hei0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/hei1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/serif0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/serif1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/app/api/health/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/app/globals.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/app/layout.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/app/page.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/components/mv/MVStudio.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/components/mv/MVStudioClient.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/db/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/db/schema.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/cues.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/props.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/segments.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/sets3d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/sfx.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/shots1.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/shots2.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/shots3.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/src/mv/shots4.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/素材许可与来源.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `交付/逃离童话镇_neno_opus5.5max/验收.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/render.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/封面.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/源码指纹.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S01.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S02.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S03.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S04.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S05.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S06.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S07.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S08.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S09.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S10.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S11.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S12.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S13.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S14.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S15.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S16.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S17.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S18.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S19.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S20.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S21.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S22.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S23.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/成片/逐镜六帧/S24.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/来源.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/检查.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/assets/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/assets/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/assets/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/mv/Player.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/mv/sets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/mv/shots1.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/mv/shots2.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/mv/shots3.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/素材许可与来源.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/音轨.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `交付/逃离童话镇_重构版sonnet5.5/验收.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `人是猫.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人是猫.mp4` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人是猫.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人是猫3dgpt6.3.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `人物.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `人物/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/index.json` | 素材规范 | 资源、坐标或来源依赖，保留原命名和登记内容。 |
| 保留 | `人物/q版/claude.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/doubao.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/gemini.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/gpt.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/grok.assets.manifest.json` | 素材规范 | 资源、坐标或来源依赖，保留原命名和登记内容。 |
| 保留 | `人物/q版/grok.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/grok_来源.md` | 素材规范 | 资源、坐标或来源依赖，保留原命名和登记内容。 |
| 保留 | `人物/q版/kimi.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/qwen.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/zai.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/笨鱼.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/笨鱼_px.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/q版/笨鱼_来源.md` | 素材规范 | 资源、坐标或来源依赖，保留原命名和登记内容。 |
| 保留 | `人物/代码/笨鱼/provenance.json` | 素材规范 | 资源、坐标或来源依赖，保留原命名和登记内容。 |
| 保留 | `人物/参考/grok/来源.md` | 素材规范 | 资源、坐标或来源依赖，保留原命名和登记内容。 |
| 保留 | `人物/参考/grok/正面_设定图.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/变体/variants.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/头像/portraits.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/提示词/claude_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/提示词/doubao_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/提示词/gemini_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/提示词/gpt_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/提示词/grok_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/提示词/kimi_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/提示词/qwen_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/提示词/zai_q版_绿幕.txt` | 提示词 | 历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。 |
| 保留 | `人物/特效/fx.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/生成/grok_绿幕_Q版.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/番外跳舞/小克跳舞.gif` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/番外跳舞/本鲸跳舞.gif` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/claude.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/doubao.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/gemini.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/gpt.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/kimi.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/qwen.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/raw/zai.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/claude.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/doubao.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/gemini.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/gpt.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/kimi.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/metrics.json` | 素材规范 | 资源、坐标或来源依赖，保留原命名和登记内容。 |
| 保留 | `人物/立绘/art/tachie/qwen.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/art/tachie/zai.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/drizzle.config.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `人物/立绘/eslint.config.mjs` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `人物/立绘/next-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/next.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `人物/立绘/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `人物/立绘/postcss.config.mjs` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `人物/立绘/public/audio/goujiqishi.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/fonts/OFL-ZCOOLKuaiLe.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `人物/立绘/public/fonts/ZCOOLKuaiLe-Regular.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/claude.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/doubao.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/gemini.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/gpt.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/kimi.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/qwen.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/public/tachie/zai.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/立绘/src/app/api/health/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/app/api/shots/[id]/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/app/api/shots/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/app/cast/page.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/app/globals.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/app/layout.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/app/page.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/components/CastStudio.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/components/MvPlayer.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/components/SiteHeader.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/components/assets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/db/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/db/schema.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/lib/storyboard.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/actions.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/cast.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/layers.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/rig.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/scene.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/src/mv/types.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `人物/立绘/tools/key-tachie.cjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `人物/立绘/tools/key-tachie.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `人物/立绘/tools/prepare-rigid-whale.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `人物/立绘/tools/render-actions.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `人物/立绘/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `人物/行走/walk.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `人物/道具/props.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `参考资料/参考MV/反乌托邦/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `参考资料/参考MV/反乌托邦/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `参考资料/参考MV/反乌托邦/scripts/qa-frames.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/scripts/render-mp4.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/scripts/subset-font.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/assets/atlas.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/assets/font.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/assets/song.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/beat.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/data/beats.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/data/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/exporter.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/fairy.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/film.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/fx.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/sets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `参考资料/参考MV/反乌托邦/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `参考资料/参考MV/反乌托邦/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `参考资料/项目调研/Agent-Reach研究/README.md` | 历史资料 | 外部研究或历史模型事实，非当前提示或运行时设置。 |
| 保留 | `参考资料/项目调研/ai-pet-7in1_形象生成与可用性_2026-11-11.md` | 历史资料 | 外部研究或历史模型事实，非当前提示或运行时设置。 |
| 保留 | `参考资料/项目调研/codex-deepseek-pet_借鉴评估_2026-11-02.md` | 历史资料 | 外部研究或历史模型事实，非当前提示或运行时设置。 |
| 保留 | `参考资料/项目调研/voxel-mv_分镜构造与Day9逐镜借鉴_2026-11-03.md` | 历史资料 | 外部研究或历史模型事实，非当前提示或运行时设置。 |
| 保留 | `参考资料/项目调研/角色丰富_图鉴接入.md` | 历史资料 | 外部研究或历史模型事实，非当前提示或运行时设置。 |
| 保留 | `告白气球-周二珂.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `在悲伤的时候 ，在痛苦的时候 ，坦率像沙漠 ️ 里的海市蜃楼 ✨。我看着你背影 ，想开口 ，那勇气却和时间偷偷溜走 ⏳.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `在悲伤的时候.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `大肥鱼翻唱《浪人琵琶》.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `寂寞烟火.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `小克跳舞.mp4` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `年轮.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `年轮MV_素材包.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `悲伤pingjie.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `情歌 .mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `慌啥子嘛.MP3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `我和你.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `我好像你.MP3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `明天你好.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `明天你好.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `明天你好fable5.2.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `樱花树下的约定.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `浪人琵琶.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `烂奇迹.MP3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new年轮/检查结果.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/源码/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new年轮/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/new年轮/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/new年轮/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/assets/benyu/benyu.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/fonts/OFL-NotoSerifSC.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/new年轮/源码/src/assets/fonts/OFL-ZCOOLXiaoWei.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/new年轮/源码/src/assets/fonts/noto-serif-sc-700-sub.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/fonts/zcool-xiaowei-sub.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/nianlun.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/arm_L_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/arm_L_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/arm_L_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/arm_R_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/arm_R_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/arm_R_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/bind.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/body.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/eye_L.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/eye_R.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/gen_back.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/gen_lookup.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/gen_sit.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/gen_walk.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/leg_L_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/leg_L_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/leg_L_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/leg_R_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/leg_R_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/assets/whale/leg_R_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/compositor.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/events.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/fonts.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/recorder.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/whale.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/mv/world.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new年轮/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new年轮/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new年轮/素材清单.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/补齐记录.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/迁移素材包/README_迁移说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new年轮/迁移素材包/audio/nianlun.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/config/assets_manifest.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/迁移素材包/config/events_sync.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/迁移素材包/config/storyboard_shots.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/迁移素材包/config/timeline_lyrics.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/迁移素材包/docs/分镜脚本.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new年轮/迁移素材包/fonts/noto-serif-sc-700-sub.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/fonts/zcool-xiaowei-sub.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/prompts/gen_back_prompt.txt` | 提示词 | 保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。 |
| 保留 | `番外MV/new年轮/迁移素材包/prompts/gen_lookup_prompt.txt` | 提示词 | 保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。 |
| 保留 | `番外MV/new年轮/迁移素材包/prompts/gen_sit_prompt.txt` | 提示词 | 保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。 |
| 保留 | `番外MV/new年轮/迁移素材包/prompts/gen_walk_prompt.txt` | 提示词 | 保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。 |
| 保留 | `番外MV/new年轮/迁移素材包/textures_procedural/benyu_note.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/textures_procedural/cloud_soft.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/textures_procedural/print_ring.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/textures_procedural/script_page.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/textures_procedural/stump_wood_rings.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/textures_procedural/tree_bark.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/benyu/benyu.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/benyu/笨鱼_来源.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/benyu/笨鱼_设定摘要与本片落点.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/generated_poses/gen_back.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/generated_poses/gen_lookup.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/generated_poses/gen_sit.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/generated_poses/gen_walk.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/arm_L_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/arm_L_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/arm_L_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/arm_R_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/arm_R_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/arm_R_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/bind.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/body.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/eye_L.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/eye_R.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/leg_L_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/leg_L_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/leg_L_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/leg_R_end.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/leg_R_lower.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/迁移素材包/whale/rig/leg_R_upper.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new年轮/配置说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new逃离童话镇/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new逃离童话镇/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/new逃离童话镇/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/new逃离童话镇/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/assets/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new逃离童话镇/src/assets/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new逃离童话镇/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/actor.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/glyphs.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/sets1.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/sets2.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/sets3.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/sets4.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/sets5.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/text3d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new逃离童话镇/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new逃离童话镇/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new逃离童话镇/分镜脚本.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new逃离童话镇/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new逃离童话镇/配置说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new雨爱/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new雨爱/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new雨爱/docs/archive-source.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new雨爱/docs/character-assets.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/new雨爱/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/new雨爱/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/new雨爱/scripts/check-mv.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/new雨爱/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/assets.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/claude.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/doubao.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/gemini.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/gpt.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/kimi.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/project-actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/project-atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/project-atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/qwen.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/cast/zai.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/assets/yuai-sifish.m4a` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/new雨爱/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/cast.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/data.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/exporter.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/overlay.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/props.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/rig.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/sets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/types.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/mv/world.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/new雨爱/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/new雨爱/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/cast/apron.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/cast/benyu.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/cast/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/delagothicone-OFL.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/delagothicone.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/lilitaone-OFL.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/lilitaone.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/mv.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/noto-OFL.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/nunito-OFL.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/public/fonts/nunito.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/serve.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/assets/ren-shi-mao.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/art.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/benyu.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/cast.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/chorus.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/clay.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/costume.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/director.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/export.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/face.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/finish.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/hair.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/market.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/mission.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/props.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/raster.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/score.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/shot.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/sky.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/stage.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/title.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/voice.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/film/whale.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/《人是猫》_gpt6.3_3D/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/SOURCES.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/edge.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/fonts/baloo2-LICENSE.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/fonts/baloo2.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/fonts/delagothicone-LICENSE.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/fonts/delagothicone.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/fonts/notosanssc-LICENSE.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/fonts/notosanssc.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/hito-wa-neko.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/public/whale.svg` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/arcade.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/benyu.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/chorus.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/clues.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/comparison.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/cover.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/ending.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/fish.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/ink.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/interlude.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/meadow.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/mission.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/movie.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/paper.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/props.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/report.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/rig.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/stage.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/title.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/track.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/voice.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/film/whale.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/《人是猫》_gpt6.3分层/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/万分之一的光/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/万分之一的光/成片/万分之一的光_封面_16比9.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/万分之一的光/成片/万分之一的光_联系表.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/万分之一的光/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/万分之一的光/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/万分之一的光/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/万分之一的光/源码/src/assets/benyu.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/万分之一的光/源码/src/assets/bgm.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/万分之一的光/源码/src/assets/tachie_whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/万分之一的光/源码/src/assets/zcool.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/万分之一的光/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/Player.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/cast.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/energy.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/film.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/props.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/mv/shotsC.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/万分之一的光/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/万分之一的光/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/万分之一的光/适配说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/上传工程_还原与出片记录.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/不小心惹了上帝/文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/不小心惹了上帝/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/不小心惹了上帝/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/assets/bgm.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/assets/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/assets/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/assets/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/assets/zcool.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/actors.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/lyrics3d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/shotTypes.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/shotsPart1.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/shotsPart2.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/不小心惹了上帝/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/不小心惹了上帝/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/不小心惹了上帝/素材/不小心惹了上帝.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/再悲伤的时候/文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/再悲伤的时候/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/再悲伤的时候/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/assets/cast.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/assets/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/assets/zcool.woff` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/sets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/subs.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/mv/timing.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/再悲伤的时候/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/再悲伤的时候/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/再悲伤的时候/素材/再悲伤的时候.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/告白气球_opus5.5/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5/delivery/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5/delivery/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/告白气球_opus5.5/delivery/remade.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5/delivery/分镜表.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5/delivery/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5/delivery/设定表追加_.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/告白气球_opus5.5/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/告白气球_opus5.5/scripts/link-assets.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/Delivery.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/assets/kuaile.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/告白气球_opus5.5/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/mv/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/mv/paris.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/mv/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/mv/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5/tools/subset_font.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/告白气球_opus5.5/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5/适配说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6587#U6848.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/assets/glyphs.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/cards.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/concept.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/dream.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/lyricsData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/street.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/mv/tex.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/tools/gen_data.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/tools/subset_font.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U6e90#U7801/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/#U8bbe#U5b9a#U8868_#U8ffd#U52a0.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/#U4ea4#U4ed8/#U756a#U5916MV/#U544a#U767d#U6c14#U7403/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/public/告白气球_README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/assets/glyphs.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/assets/kuaile.otf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/cards.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/concept.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/dream.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/lyricsData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/street.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/mv/tex.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/告白气球_opus5.5_笨鱼发/适配说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/坏女孩Fable/Fable.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/坏女孩Fable/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/坏女孩Fable/api/beats.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/坏女孩Fable/api/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/坏女孩Fable/api/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/坏女孩Fable/assets/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/坏女孩Fable/assets/fontData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/坏女孩Fable/entry.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/坏女孩Fable/public/song.m4a` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_0.7s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_150.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_190.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_3.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_6.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_62.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_65.5s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_68.5s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_71.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_74.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_77.5s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_78.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_79.5s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_84.0s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/坏女孩Fable/成片/抽帧_92.5s.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/寂寞烟火/成片/寂寞烟火_封面_16比9.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/成片/寂寞烟火_联系表.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/寂寞烟火/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/寂寞烟火/源码/scripts/generate_blender_assets.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/benyu_px.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/jimo-yanhuo.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/arched_footbridge.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/coastal_lamp_pine.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/dawn_breakwater.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/dream_crescent_arch.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/harbor_lighthouse.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/mirror_pavilion.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/origami_boat_rainbow.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/sea_arch_pillars.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/star_astrolabe.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/time_tea_pavilion.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/models/viaduct_bridge.glb` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-100-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-101-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-102-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-103-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-104-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-105-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-107-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-108-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-109-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-110-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-111-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-112-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-113-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-114-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-115-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-116-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-117-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-118-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-119-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-22-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-26-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-27-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-33-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-34-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-35-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-48-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-52-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-54-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-57-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-61-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-65-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-69-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-70-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-73-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-89-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/assets/noto/noto-sans-sc-latin-400-normal.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/寂寞烟火/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/mv/data.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/mv/shaders.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/mv/world.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/noto-subset.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/寂寞烟火/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/寂寞烟火/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/寂寞烟火/适配说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/IMPLEMENTATION.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/OFL-Noto.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/OFL-ZCOOL.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/cover.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/title.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/ui-cjk.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/assets/zcool.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/generated.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/opening.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/scenesA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/mv/scenesB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/tests/qa-summary.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/tests/review-mv.cjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/情歌_opus5.5max-gpt6max开头/素材/情歌.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/assets/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/assets/zcool.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/mv/generated.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/mv/scenesA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/mv/scenesB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/情歌_opus5.5max/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/情歌_opus5.5max/素材/情歌.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/我和你_low3d/源码/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/我和你_low3d/源码/drizzle.config.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/我和你_low3d/源码/eslint.config.mjs` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/我和你_low3d/源码/next-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/next.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/我和你_low3d/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/我和你_low3d/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/我和你_low3d/源码/postcss.config.mjs` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/我和你_low3d/源码/public/downloads/wohe-ni-props-README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/我和你_low3d/源码/public/fonts/OFL-Noto.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/我和你_low3d/源码/public/fonts/wohe-cjk.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/audio/wohe-ni.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/claude.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/doubao.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/fx.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/gemini.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/gpt.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/index.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/kimi.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/portraits.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/props.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/qwen.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/variants.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/walk.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/whale.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/cast/zai.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/props/backpack.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/props/paperplane.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/props/sneakers.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/props/toys.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/props/tv.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/public/mv/props/wateringcan.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/我和你_low3d/源码/src/app/2d/page.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/app/api/health/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/app/api/notes/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/app/globals.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/app/layout.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/app/page.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/components/MVPlayer.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/components/Studio.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/db/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/db/schema.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv/assets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv/draw.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv3d/director.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv3d/ideas.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv3d/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/src/lib/mv3d/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/我和你_low3d/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/我和你_low3d/素材/generate_props.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/我和你_low3d/道具提示词.txt` | 提示词 | 保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。 |
| 保留 | `番外MV/我和你_low3d/道具索引.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/我和你_low3d/道具说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/封面/把回忆拼好_opus5.5max_3比4.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/封面/把回忆拼好_opus5.5max_4比3.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/文案与封面.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/actors.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/assets/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/assets/zcool.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/common.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/data.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/glyphs.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/lyricsRig.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/mv/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/把回忆拼好_opus5.5max/素材/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/把回忆拼好_交付总览.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/明天你好_fable5.2/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/明天你好_fable5.2/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/明天你好_fable5.2/archive-source.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/明天你好_fable5.2/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/明天你好_fable5.2/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/明天你好_fable5.2/render-report.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/明天你好_fable5.2/scripts/render.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/mv/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/明天你好_fable5.2/src/mv/assets/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/明天你好_fable5.2/src/mv/atlas.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/mv/scenesA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/mv/scenesB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/明天你好_fable5.2/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/明天你好_fable5.2/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/明天你好_fable5.2/成片/明天你好_fable5.2.mp4` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/樱花树下的约定/文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/樱花树下的约定/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/樱花树下的约定/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/assets/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/assets/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/exporter.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/lyrics3d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/scenesA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/scenesB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/樱花树下的约定/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/樱花树下的约定/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/浪人琵琶/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/浪人琵琶/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/浪人琵琶/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶/shots/common.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶/shots/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶/shots/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶/分镜脚本.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/浪人琵琶/成片/浪人琵琶.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶/成片/浪人琵琶_分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/浪人琵琶/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶/素材/浪人琵琶.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/remade.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/分镜表.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/成片/浪人琵琶_fable5.2_分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/scripts/link-assets.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/Delivery.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/mv/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/mv/sets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/mv/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/mv/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/tools/subset_font.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/设定表_追加.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_fable5.2/适配说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/delivery_export/remade.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/assets/OFL-MaShanZheng.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/assets/cast.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/assets/mvbrush.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/delivery/pack.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/delivery/prepare_assets.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/delivery/remade.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/mv/castData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/mv/draw.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/mv/render.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/浪人琵琶_字字分镜/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/童话镇/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/童话镇/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/童话镇/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/童话镇/plan.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/童话镇/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/童话镇/shots/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/童话镇/shots/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/童话镇/成片/.gitkeep` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/童话镇/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/童话镇/成片/童话镇.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/童话镇/成片/童话镇_分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/童话镇/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/童话镇/素材/.gitkeep` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/童话镇/素材/童话镇.m4a` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/譬如我/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/譬如我/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/譬如我/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/譬如我/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/assets/OFL-Noto.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/譬如我/src/assets/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/譬如我/src/assets/glyphs.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/譬如我/src/assets/serif.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/譬如我/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/cards.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/concept.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/lyricsData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/setsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/setsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/mv/tex.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/譬如我/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/譬如我/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/譬如我/适配说明.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/分镜表.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/卡点.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/审片记录.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/成片/.gitkeep` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/.gitignore` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/public/mv/OFL-ZCOOLKuaiLe.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/public/mv/atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/public/mv/kuaile.otf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/main.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/mv/data.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/mv/world.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/src/style.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/素材许可与来源.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/超级棒棒糖_童年治愈3D/设定表_超级棒棒糖.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/达拉崩吧/CREDITS` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/达拉崩吧/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/达拉崩吧/TREATMENT.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/达拉崩吧/build.sh` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/达拉崩吧/character_sheet.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧/dalabengba.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/达拉崩吧/events.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/达拉崩吧/fonts/LICENSE.font.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/达拉崩吧/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/mix.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/达拉崩吧/poster.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧/src/cast.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/src/glyphs.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/src/main.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/src/px.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/src/scenes.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/src/sprites_data.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/src/timeline.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/src/ui.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧/发布文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/达拉崩吧/封面/封面_验收.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/达拉崩吧/封面/达拉崩吧MV_封面_3比4.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧/封面/达拉崩吧MV_封面_4比3.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/debug.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/render.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/封面/封面_验收.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/封面/达拉崩吧opus5.5max_封面_3比4.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/封面/达拉崩吧opus5.5max_封面_4比3.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/MV_README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/drizzle.config.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/eslint.config.mjs` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/next-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/next.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/postcss.config.mjs` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/public/audio/dalabengba.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/public/fonts/OFL-ZCOOLKuaiLe.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/public/fonts/ZCOOLKuaiLe-Regular.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/public/mv/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/scripts/smoke.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/scripts/write-readme.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/api/export-mp4/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/api/health/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/api/lyrics/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/api/reviews/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/api/shots/[code]/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/api/shots/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/globals.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/layout.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/app/page.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/components/MvPlayer.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/components/PlayerShell.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/db/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/db/schema.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/lib/mv-data.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/atlas.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/atlasData.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/exportVideo.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/hud.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/src/mv/world.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/达拉崩吧opus5.5max/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/make_covers.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/render.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/shot1.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/封面/逃离童话镇_fable5.22d_3比4.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/封面/逃离童话镇_fable5.22d_4比3.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/成片/分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/文案.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/package-lock.json` | 工具配置 | 依赖版本用于复现，不是语言模型设置，本次不升级。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/package.json` | 工具配置 | 独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/Player.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/fonts/brush.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/fonts/dot.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/fonts/hei.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/fonts/play.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/fonts/serif.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/fonts/ui.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/assets/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/board.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/env.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/post.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/scenes1.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/scenes2.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/scenes3.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/scenes4.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/mv/typo.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/utils/cn.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/逃离童话镇_fable5.22d/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/audio/seg1.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/audio/seg2.wav` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/audio/song.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/OFL-ZCOOLKuaiLe.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/ZCOOLKuaiLe-Regular.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/brush0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/brush1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/cute0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/cute1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/hei0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/hei1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/serif0.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/serif1.woff2` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/app/api/health/route.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/app/globals.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/app/layout.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/app/page.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/components/mv/MVStudio.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/components/mv/MVStudioClient.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/db/index.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/db/schema.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/audio.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/cues.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/lyrics.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/props.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/segments.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/sets3d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/sfx.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/shots1.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/shots2.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/shots3.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/src/mv/shots4.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/tsconfig.json` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/逃离童话镇_neno_opus5.5max/源码/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `番外MV/雨爱/README.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/雨爱/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/雨爱/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/雨爱/media/yuai-sifeng.m4a` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/雨爱/plan.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/雨爱/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/雨爱/shots/common.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/雨爱/shots/shotsA.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/雨爱/shots/shotsB.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/雨爱/shots/shotsC.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `番外MV/雨爱/封面/剧照_20.40s_无字幕_竖版底图.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/雨爱/封面/剧照_32.17s_无字幕_横版底图.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/雨爱/封面/雨爱_3比4.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/雨爱/封面/雨爱_4比3.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/雨爱/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `番外MV/雨爱/成片/雨爱.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/雨爱/成片/雨爱_分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `番外MV/雨爱/文案与封面.md` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `番外MV/雨爱/歌词.srt` | 历史资料 | 单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。 |
| 保留 | `红色高跟鞋(1).mp4` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `红色高跟鞋.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `绿色.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `绿色.mp4` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `考察资料/DeepSeek资料.md` | 历史资料 | 外部研究或历史模型事实，非当前提示或运行时设置。 |
| 保留 | `考察资料/归档_DeepSeek资料_旧版全时间线.md` | 历史资料 | 外部研究或历史模型事实，非当前提示或运行时设置。 |
| 保留 | `背对背拥抱.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `若是月亮还没来.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `譬如我.mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `譬如我精华.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `设定/AI娘设定总纲.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/Grok.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/Kimi.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/千问.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/哈吉米.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/小克.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/狐狸.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/笨鱼.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/老大.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/豆包.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/人物/龙娘.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `设定/备选池.md` | 素材规范 | 人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。 |
| 保留 | `超级棒棒糖.WAV` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `逃离童话镇 (2).mp3` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/actions_preview/README.md` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/actions_preview/app.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/actions_preview/film_compare/README.md` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/actions_preview/film_compare/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/actions_preview/film_compare/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/actions_preview/film_compare/contact.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/actions_preview/film_compare/film.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/actions_preview/film_compare/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/actions_preview/film_compare/original.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/actions_preview/film_compare/v1.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/actions_preview/film_compare/v2.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/actions_preview/film_compare/v2_similarity.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/actions_preview/fonts/ZCOOLKuaiLe-Regular.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/actions_preview/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/actions_preview/server.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/actions_preview/styles.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/cast/bake_atlas.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cast/check_walk_frames.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cast/source/actions_data.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/cast/source/gif.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cast/source/motion_core.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cast/source/pixel_things.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cast/source/px.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/cast/source/sprites_data.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/cast/source/walk_cycle_data.js` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/walk_legacy.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/whale_point_clean.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/whale_point_ref.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/whale_side_clean.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/whale_sprites.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/whale_wave_clean.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/cast/source/whale_redraw_refs/whale_wave_ref.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/cli/audio_mix.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cli/mouth_envelope.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cli/new.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/cli/qa.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/engine/Film.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/actors.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/assets.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/assets/cast_actions.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/engine/assets/cast_atlas.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/engine/assets/cast_atlas.png` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/engine/assets/fonts/OFL-ZCOOLKuaiLe.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `通用模板/engine/assets/fonts/OFL-ZCOOLXiaoWei.txt` | 素材规范 | 上游许可和署名原文需保留，不能当作可精简的行为规则。 |
| 保留 | `通用模板/engine/assets/fonts/ZCOOLKuaiLe-Regular.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/engine/assets/fonts/ZCOOLXiaoWei-Regular.ttf` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/engine/assets/tachie_anchors.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/engine/core.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/engine.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/fonts.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/glyphs.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/kit.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/motion.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/post.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/project.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/props.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/register.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/rigid-character.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/sets.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/subtitle-layout.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/subtitles.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/tachie.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/text.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/engine/timeline.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/index.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/rig.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/src/App.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/src/index.css` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/src/main.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/src/rig-inspector.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/src/vite-env.d.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/preview/vite.config.ts` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `通用模板/tests/asset-policy.test.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/browser-expressive.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/cast.test.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/cli.test.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/core.test.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/expressive.test.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/fixtures/day14_planning.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/tests/fixtures/day14_台词.txt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/tests/fixtures/expressive-browser.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/tests/fixtures/expressive.html` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/tests/test_cli.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/test_mouth_envelope.py` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/text.test.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/timeline.test.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/tests/tpl-loader.mjs` | 自动化 | 脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。 |
| 保留 | `通用模板/来源/report.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/day/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/day/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/day/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/day/shots/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/day/台词.txt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/样板/day/成片/.gitkeep` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `通用模板/样板/day/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/day/成片/口播样板_分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/样板/day/成片/口播样板_无声样片.srt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/样板/mv/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/mv/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/mv/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/mv/shots/expressive.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/mv/shots/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/mv/成片/.gitkeep` | 工具配置 | 构建、预览、目录或版本控制配置，与模型调用参数无关。 |
| 保留 | `通用模板/样板/mv/成片/MV样板_分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/样板/mv/成片/MV样板_无声样片.srt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/样板/mv/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/mv/歌词.srt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/样板/rigid/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/rigid/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/rigid/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/rigid/台词.txt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/样板/tachie/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/tachie/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/tachie/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/tachie/shots/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/tachie/成片/qa.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/tachie/成片/长大样板_分镜总览.jpg` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/样板/tachie/成片/长大样板_无声样片.srt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/样板/tachie/成片/长大样板_长大段.gif` | 媒体文件 | 二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。 |
| 保留 | `通用模板/样板/tachie/歌词.srt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `通用模板/样板/whale_clarity/cues.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/whale_clarity/film.json` | 业务数据 | 项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。 |
| 保留 | `通用模板/样板/whale_clarity/project.tsx` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/whale_clarity/shots/shots.ts` | 业务源码 | 业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。 |
| 保留 | `通用模板/样板/whale_clarity/台词.txt` | 项目说明 | 仅对应模板 API、样例、测试或维护操作，不强制新作品采用。 |
| 保留 | `雨爱司鱼版.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |
| 保留 | `鱼爱opus.zip` | 历史资料 | 独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。 |

### ZIP 内部文件

| 处置 | 归档路径 | 理由 |
| --- | --- | --- |
| 保留 | `fable5.2max年轮.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/bind.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/prompts/back_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/prompts/sit_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `fable5.2max年轮.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/audio.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/compositor.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/events.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/lyricfx.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/pack.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/recorder.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/shots.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/timeline.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/whale.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/mv/world.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/vite-env.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/arm_R_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/leg_L_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/leg_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/leg_R_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/eye_R.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/arm_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/leg_R_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/arm_L_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/arm_R_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/arm_L_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/body.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/leg_R_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/leg_L_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/arm_R_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/eye_L.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/gen_sit.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `fable5.2max年轮.zip!/src/assets/whale/gen_back.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `gpt6.3分层.zip!/SOURCES.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/public/fonts/baloo2-LICENSE.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/public/fonts/delagothicone-LICENSE.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/public/fonts/notosanssc-LICENSE.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/public/whale.svg` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/arcade.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/benyu.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/chorus.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/clues.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/comparison.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/cover.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/ending.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/fish.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/ink.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/interlude.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/meadow.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/mission.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/movie.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/paper.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/props.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/report.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/rig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/stage.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/title.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/track.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/voice.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/film/whale.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `gpt6.3分层.zip!/public/fonts/baloo2.woff2` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `gpt6.3分层.zip!/public/fonts/delagothicone.woff2` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `gpt6.3分层.zip!/public/fonts/notosanssc.woff2` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `gpt6.3分层.zip!/public/edge.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `gpt6.3分层.zip!/public/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `gpt6.3分层.zip!/public/hito-wa-neko.mp3` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/assets/whale/bind.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/audio.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/bundle.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/compositor.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/events.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/fonts.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/recorder.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/shots.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/timeline.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/whale.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/mv/world.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/vite-env.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮.zip!/src/assets/whale/arm_L_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/arm_R_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/arm_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/arm_R_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/fonts/noto-serif-sc-700-sub.ttf` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/arm_L_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/arm_R_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/eye_L.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/eye_R.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/gen_back.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/fonts/zcool-xiaowei-sub.ttf` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮.zip!/src/assets/whale/leg_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/body.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/eye_L.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/eye_R.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/arm_L_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/arm_L_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/arm_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/arm_R_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/arm_R_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/arm_R_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/leg_L_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/leg_L_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/leg_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/leg_R_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/leg_R_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/leg_R_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/generated_poses/gen_back.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/generated_poses/gen_sit.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/generated_poses/gen_lookup.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/generated_poses/gen_walk.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/benyu/benyu.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/fonts/noto-serif-sc-700-sub.ttf` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/fonts/zcool-xiaowei-sub.ttf` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/textures_procedural/cloud_soft.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/textures_procedural/print_ring.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/textures_procedural/benyu_note.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/textures_procedural/tree_bark.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/textures_procedural/script_page.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/textures_procedural/stump_wood_rings.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/audio/nianlun.wav` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/rig/bind.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/benyu/笨鱼_来源.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/whale/benyu/笨鱼_设定摘要与本片落点.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/prompts/gen_back_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/prompts/gen_sit_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/prompts/gen_lookup_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/prompts/gen_walk_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/docs/分镜脚本.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/config/timeline_lyrics.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/config/storyboard_shots.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/config/events_sync.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/README_迁移说明.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new年轮_本鲸MV_v3_完整迁移包(含WAV).zip!/config/assets_manifest.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/docs/character-assets.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/scripts/check-mv.mjs` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/assets/cast/project-actions.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/assets/cast/project-atlas.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/assets.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/cast.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/data.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/exporter.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/overlay.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/props.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/rig.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/sets.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/shots.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/shotsA.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/shotsB.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/types.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/mv/world.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `new雨爱.zip!/src/assets/cast/gemini.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/kimi.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/claude.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/zai.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/qwen.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/gpt.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/project-atlas.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/yuai-sifish.m4a` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `new雨爱.zip!/src/assets/cast/doubao.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/README.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/delagothicone-OFL.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/lilitaone-OFL.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/noto-OFL.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/nunito-OFL.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/art.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/benyu.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/cast.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/chorus.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/clay.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/costume.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/director.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/export.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/face.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/finish.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/hair.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/market.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/mission.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/props.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/raster.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/score.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/shot.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/sky.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/stage.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/title.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/voice.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/film/whale.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/vite-env.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/delagothicone.woff2` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/lilitaone.woff2` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/nunito.woff2` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/cast/benyu.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/fonts/mv.woff2` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/cast/apron.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/public/cast/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人是猫3dgpt6.3.zip!/src/assets/ren-shi-mao.mp3` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/atlas.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/index.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/q版/claude.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/doubao.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/gemini.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/gpt.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/grok.assets.manifest.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/q版/grok.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/grok_来源.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/q版/kimi.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/qwen.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/zai.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/笨鱼.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/笨鱼_px.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/q版/笨鱼_来源.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/参考/grok/来源.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/参考/grok/正面_设定图.jpg` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/变体/variants.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/头像/portraits.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/提示词/00_通用规则.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/claude_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/doubao_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/gemini_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/gpt_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/grok_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/kimi_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/qwen_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/whale_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/zai_q版_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/满月篇/whale_仰望_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/满月篇/whale_抱笨鱼_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/满月篇/whale_捧山茶_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/满月篇/道具_白山茶三态_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/提示词/满月篇/道具_路灯_绿幕.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `人物.zip!/人物/特效/fx.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/生成/grok_绿幕_Q版.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/生成/满月篇/assets.manifest.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/生成/满月篇/whale_hold_camellia.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/生成/满月篇/whale_hug_benyu.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/生成/满月篇/whale_lookup.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/生成/满月篇/原件/README.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/生成/满月篇/来源.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/README.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/claude.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/doubao.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/gemini.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/gpt.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/kimi.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/qwen.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/raw/zai.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/claude.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/doubao.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/gemini.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/gpt.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/kimi.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/metrics.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/qwen.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/art/tachie/zai.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/drizzle.config.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/eslint.config.mjs` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/next-env.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/next.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/postcss.config.mjs` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/public/audio/goujiqishi.mp3` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/fonts/OFL-ZCOOLKuaiLe.txt` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/public/fonts/ZCOOLKuaiLe-Regular.ttf` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/claude.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/doubao.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/gemini.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/gpt.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/kimi.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/qwen.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/public/tachie/zai.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/立绘/src/app/api/health/route.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/app/api/shots/[id]/route.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/app/api/shots/route.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/app/cast/page.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/app/globals.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/app/layout.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/app/page.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/components/CastStudio.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/components/MvPlayer.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/components/SiteHeader.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/components/assets.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/db/index.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/db/schema.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/lib/storyboard.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/actions.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/cast.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/layers.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/rig.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/scene.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/shots.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/timeline.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/src/mv/types.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/tools/key-tachie.cjs` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/tools/key-tachie.mjs` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/tools/prepare-rigid-whale.py` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/tools/render-actions.mjs` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/立绘/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `人物.zip!/人物/行走/walk.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/props.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/满月篇/camellia_bloom.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/满月篇/camellia_bloom_hd.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/满月篇/camellia_bud.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/满月篇/camellia_bud_hd.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/满月篇/camellia_half.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/满月篇/camellia_half_hd.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `人物.zip!/人物/道具/满月篇/streetlamp.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/README.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/prompts/whale_back_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `年轮MV_素材包.zip!/prompts/whale_sit_prompt.txt` | 包内历史提示词，仅追溯，当前未注册或执行。 |
| 保留 | `年轮MV_素材包.zip!/data/timeline.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/data/events.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/data/shots.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/vite-env.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/whale.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/world.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/shots.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/audio.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/compositor.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/recorder.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/timeline.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/events.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/lyricfx.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/mv/pack.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/src/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `年轮MV_素材包.zip!/assets/audio/nianlun.wav` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/body.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/eye_L.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/eye_R.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/arm_L_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/arm_L_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/arm_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/arm_R_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/arm_R_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/arm_R_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/leg_L_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/leg_L_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/leg_L_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/leg_R_upper.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/leg_R_lower.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/leg_R_end.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/gen/whale_back.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/gen/whale_sit.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `年轮MV_素材包.zip!/assets/whale/rig/bind.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/mv/atlas.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/mv/engine.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/mv/kit.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/mv/scenesA.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/mv/scenesB.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/vite-env.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `明天你好fable5.2.zip!/src/mv/assets/song.mp3` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `明天你好fable5.2.zip!/src/mv/assets/atlas.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `雨爱司鱼版.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/data.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/exporter.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/stage/Stage.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/stage/chibi.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/stage/directors.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/stage/faces.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/stage/materials.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/stage/props.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/stage/sets.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/vite-env.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `雨爱司鱼版.zip!/src/assets/yuai-siyu.mp3` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/.gitignore` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/README.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/docs/archive-source.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/docs/character-assets.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/docs/storyboard.md` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/index.html` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/package-lock.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/package.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/scripts/check-mv.mjs` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/App.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/project-actions.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/project-atlas.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/assets.d.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/index.css` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/main.tsx` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/cast.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/data.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/exporter.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/kit.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/overlay.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/props.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/rig.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/sets.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/shots.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/shotsEnd.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/shotsMid.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/shotsOpen.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/types.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/mv/world.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/utils/cn.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/tsconfig.json` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/vite.config.ts` | 包内副本，静态检索未发现代理加载配置。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/qwen.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/gemini.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/doubao.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/whale.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/claude.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/zai.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/yuai-sifish.m4a` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/gpt.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/kimi.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
| 保留 | `鱼爱opus.zip!/src/assets/cast/project-atlas.png` | 归档资源按条目名和类型盘点，未提取或分析媒体。 |
