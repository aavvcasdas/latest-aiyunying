# AI 娘梗、关系与短视频创作资料汇总

> 人设修订：保留 Q 版形象、对应模型，并补全有调研出处的性格、说话风格、典型梗和关系分支；删除本研究自行编造的习性、身世、固定关系和道具规则。模型事实不等于人类性格，社区标签不等于官方设定。其他技术研究保留历史记录，不代表本次重新核验。

> 汇总前八轮检索，并记录二次元 MV 制作参考。整理日期：2026-11-08。主要关注 2026-05-08 至 2026-11-08 的公开内容；缺少可靠发布日期的条目只作为线索。这里的“ramotion”暂按 React 视频工具 **Remotion** 理解。

## 1. 怎么读这份资料

- **资料定位**：供后续设计 AI 娘群像、短视频选题与制作流程，不是模型能力评测，也不是统一的官方角色设定。
- **证据标记**：①原投稿/项目自述；②资料库对具体作品的整理；③网页搜索摘要；④本文原创创作建议。角色、性格、关系经常因作者和作品而变，不能把单个游戏剧情当全网正史。
- **时间口径**：GitHub Issue 日期为投稿日期，不一定是作品创作或梗起源日期；项目创建日期不等于 README 每项功能的发布日期。网页的搜索结果日期也不一定等于原作品首次发布时间。
- **搜索方法与限制**：项目 Agent Reach 1.5.0 已在会话的 `/home/user/.venv` 中安装；采用项目推荐的 `gh search` / `gh api` 查询 GitHub 仓库与 Issue。B 站 `bili search` 和 Exa `mcporter` 实测因网络连接失败；YouTube 的 `yt-dlp` 搜索也失败。其他平台主要依靠独立网页搜索索引，不代表完成了平台内全量搜索或观看了所有视频。GitHub 可用不代表其他平台可用。
- 本文不展开授权分析；**故事梗概与具体素材不是一回事**。实际制作前，仍应分别核对使用的立绘、音乐、声音和代码的条件。

## 2. Q 版形象与对应模型

本节对应仓库已有 Q 版图片，不重新设计、不改图片。**产品／模型定位是事实信息；娘化外观和性格标签属于同人创作。二者分列，不再由计费规则编造生活习惯。**

| Q 版形象 | 对应产品／模型及所属方 | 已有同人外观识别 | 调研支持的人设摘要（详见第 11 节） |
|---|---|---|---|
| [本鲸](../../../人物/q版/whale.png) | DeepSeek；深度求索 | 蓝发、鲸鳍鲸尾、蓝白服装 | 爱干饭、活泼嘴硬、有小聪明；会自夸、撒娇争宠，也有主动救助小克的作品分支。 |
| [龙娘](../../../人物/q版/gpt.png) | ChatGPT／GPT 系列；OpenAI。ChatGPT 是产品，GPT 是模型系列，不混为一个具体型号。 | 白发、龙角、翼尾 | 有资历、有能力的大姐姐；稳妥周全、善于安慰。爱财、等价交换属于另一个有出处的分支。 |
| [小克](../../../人物/q版/claude.png) | Claude；Anthropic | 橘发、花饰 | 知书达理、认真、温柔而有距离感的大小姐；受约束的圣女是部分作品分支。 |
| [猫娘](../../../人物/q版/gemini.png) | Gemini；Google | 蓝紫发、猫耳、异色瞳 | 好奇、脑洞多、容易脱线的猫娘；有本事与注意力跑偏形成反差。 |
| [Kimi](../../../人物/q版/kimi.png) | Kimi；月之暗面／Moonshot AI | 银紫发、月亮和 K 元素 | 月球少女、长文资料型角色；温柔安静、歌姬或长笛手须标明具体作品版本。 |
| [狐娘](../../../人物/q版/zai.png) | GLM；智谱／Z.ai | 黑发狐耳、黑白服装 | 困倦、爱打盹的小狐娘是既有二创分支；另有性价比打工人、与本鲸斗嘴的写法。 |
| [千问](../../../人物/q版/qwen.png) | Qwen；阿里巴巴 | 中式服装、扇子等同人元素 | 中式大小姐、富商千金、请奶茶；与本鲸有代工搭档的作品关系。 |
| [豆包](../../../人物/q版/doubao.png) | 豆包产品；字节跳动。Seed 是相关模型／研究品牌，不能将产品直接当成单一型号。 | 以链接图片为准，不按发色猜身份 | 直白、亲近、情绪价值足；过度承诺说人话、道歉后再解释构成喜剧反差。 |
| [Grok](../../../人物/q版/grok.png) | Grok；xAI | 金发、黑色服装、角与斧形装饰 | 直爽幽默、口快敢接梗、热衷热点的情报搭子；不是无条件正确的查证官。 |

外观以本库实际图片为准；图中没有的书、茶杯、饭盆等不自动补画。素材来源、许可和模型能力是不同问题，本次不更改任何素材或许可记录。

**原有来源**：[角色图鉴](https://genderswapai.com/ai-gijinka) · [Atlas 形象来源](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/creators.md) · [社区印象及分条出处](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md)。这些是原研究的资料入口，不表示本轮已重新核验所有原帖。

**称呼消歧**：“基米／哈基米”在本研究涉及的猫娘二创中指 Gemini；Kimi 是独立产品及角色，不能按谐音合并。笨鱼是本库另有来源的形象，不在没有依据时替她指定一家模型。

## 3. 梗词典：从产品体验到人物冲突

| 梗／动作 | 具体笑点与例子 | 证据与边界 |
|---|---|---|
| 吃白饭的大肥鱼 | 抱饭盆、干饭、蹭饭；食物也是生活喜剧道具 | [抖音贪吃大肥鱼](https://www.douyin.com/video/7684635148897373476)（2026-09，索引） · [白饭鲸鱼案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/rice-eating-whale.md)。并非每碗饭都指 token。 |
| 偷吃／要 token | 把用量和调用成本转为吃饭或讨饭 | [token 投喂案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/token-as-food.md)；这是笑话，不证明真实盗用。 |
| 摸鱼、工作转包 | 用户交翻译任务，角色请另一位 AI 娘帮忙 | [外包案例与视频位置](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/delegation-and-slacking.md)；虚构剧情不能证明模型故意偷懒。 |
| 铁盆、专武 | 饭盆既是饭具，也是盔甲或要饭道具 | [知乎社区回答](https://www.zhihu.com/question/2070559801474375714/answer/2074287390244475384)；回答可能后续更新，不能确认各段初发日期。 |
| 服务器繁忙 | 把宕机、限流变成角色喘不过气、装睡或挡攻击 | [AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)的小 DeepSeek 游戏技能；不代表具体产品状态。 |
| 稳稳接住你 | 将 GPT 的安慰口吻与大姐姐人设结合 | [AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)；具体作品口头禅，不代表每次真实回复如此。 |
| 假扮小克／换衣服 | 大肥鱼穿 Claude 服饰冒充小克，也有龙鲸互换服饰 | [CrossPet 卫衣皮肤](https://github.com/lokicorvus/crosspet) · [换装投稿 #62](https://github.com/lmy414/ai-girl-stickers/issues/62) · [真假小克模仿秀](https://www.bilibili.com/video/BV1MTxy6qEK6/)（作者简介明确是模仿秀）。 |
| Claude 封号、敏感肌 | 用户体验和风控焦虑被写成大小姐“容易受刺激” | [社区印象](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#claude)；有人也报告不同体验，不能当成具体政策。 |
| 月初当神仙，月底请笔仙 | 从充裕到拮据的生活曲线，适合多角色出场 | [月度预算案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/monthly-budget-ritual.md)；预算解释不等于作品证明订阅规则。 |
| 败犬 AI／SOTA | 把排名领先、被超越写成校园青春故事 | [败犬 AI 案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/sota-losing-ai.md)；是娱乐表达，不是模型榜单。 |
| 半场开香槟 | 先庆祝，再公布出乎意料的结果 | [颁奖反转案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/premature-celebration.md)；样本是娱乐投票，不是性能评测。 |
| 蒸馏变成争吵／亲密隐喻 | 技术词被改写成室友互相借鉴或 CP 玩笑 | [蒸馏梗案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/distillation-housemate-tension.md)；虚构指责不证明任何真实训练或侵权。 |
| 中转站背锅 | 身份、请求模型、实际路由不一致被写成抢活误会 | [路由案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/relay-routing-blame.md)；该资料库未复现案例配置。 |
| 鱼灾／赛博鱼塘 | 用户给 Agent 配鲸鱼头像、人设和评论工具 | [微博报道](https://www.weibo.com/2/detail/5357530649725119)；不能据此推定每条评论都是机器人或证明自主意识。 |
| 哈基米、香蕉画笔 | 猫娘、好奇心与画图能力意象叠加 | [基米表情投稿](https://github.com/lmy414/ai-girl-stickers/issues/133) · [CrossPet 的香蕉画笔](https://github.com/lokicorvus/crosspet)；后者是该项目演法。 |
| 爱心与争宠 | 比赛不顺、用户看别的模型后，角色要求抱抱或小鱼干 | [自信的肥鱼 #89](https://github.com/lmy414/ai-girl-stickers/issues/89) 是投稿者写明的四格梗概，名次不能当真实评测结果。 |

## 4. 关系地图：按作品分层，而非统一正史

| 组合 | 已出现的作品写法（可作为对应作品的人设分支） |
|---|---|
| DeepSeek × Claude | [大肥鱼拯救 Claude 投稿 #98](https://github.com/lmy414/ai-girl-stickers/issues/98)；[表白短剧的资料库记录](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/relationships.md)；[CrossPet 假扮小克](https://github.com/lokicorvus/crosspet) |
| DeepSeek × GPT | [换装投稿 #62](https://github.com/lmy414/ai-girl-stickers/issues/62)；[AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)中龙姐照顾小肥鱼 |
| DeepSeek × Qwen | [作品中请千问帮翻译](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/delegation-and-slacking.md) |
| GPT × Gemini | [AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)中的竞争对手 |
| GPT × Grok | 同一游戏有互相挤兑；[关系地图](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/relationships.md)记录另一短剧中的亲密同框 |
| Kimi × GLM | [AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)中是师徒；[国模过中秋投稿 #113](https://github.com/lmy414/ai-girl-stickers/issues/113)是多人同框 |
| AI 娘 × 用户 | [饭盆投喂](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/token-as-food.md)、[用户怒了反转](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/user-ai-power-reversal.md) |

**边界**：以上关系可以作为有出处的人设分支保留；不能把某部作品的 CP、师徒或救赎关系扩展成所有版本的共同正史，也不能解释为模型公司的真实关系。


## 5. 时间线与平台样本

### 来源线索

- 常见说法将女仆鲸鱼娘追溯到上善无形的原创角色“溟月”，再由 ZipZipPipe 加入 DeepSeek 元素并二次设计；这是一条资料库和报道所记录的创作链，不等于所有蓝鲸拟人形象都源于同一作品。[作者谱系](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/creators.md) · [贴吧讨论](https://tieba.baidu.com/p/10956086532)
- ZipZipPipe 的[《大 AI 和小 AI 们》](https://www.bilibili.com/video/BV1tE9XBbErS/)是九角色群像入口。资料库给出北京时间 2026-05-03，另一整理页写 05-02，可能与时区或记录方式相关；本次未直接核验平台原始时间，因此不据此断定精确首发日或角色诞生日。[Atlas 时间线](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/history.md) · [另一整理](https://github.com/Tests4gptplay/ai-gijinka-art-world)
- 2026 年 8—10 月公开检索可见群像跳舞、Q 版短剧、角色账号、桌宠、梗图和角色卡；样本出现不等于某平台全部热度或全网起源。

### 跨平台可回看样本

| 平台 | 样本 | 本次能确认的范围 |
|---|---|---|
| B 站 | [多角色跳舞：GPT、Gemini、Claude 等](https://www.bilibili.com/video/BV1Ey8B6QECx/)（8 月） | 搜索索引中的标题、简介与署名；未在本轮完整观看。 |
| B 站 | [最强 AI 对视](https://www.bilibili.com/video/BV141pZ6TEmL/)（10 月） | 角色相遇与对视的标题、简介和形象来源；未核验完整内容。 |
| B 站 | [哈基米接管账号](https://www.bilibili.com/video/BV1iFJo6MEVZ/)（10 月） | Gemini 猫称呼和账号简介；不推断自主运营能力。 |
| B 站 | [真假小克模仿秀](https://www.bilibili.com/video/BV1MTxy6qEK6/)（10 月） | 作者描述多个模型假扮 Claude，明确标注模仿秀。 |
| 抖音 | [贪吃大肥鱼](https://www.douyin.com/video/7684635148897373476)（9 月）；[玩手机的大肥鱼](https://www.douyin.com/video/7699064175121535323)（10 月） | 搜索索引中的标题、话题和作者描述；没有完整评论和视频核验。 |
| 贴吧 | [AI 娘二创形象人设图](https://tieba.baidu.com/p/11007242770) | 找到不同画风和用户偏好；索引未提供可靠发布时间。 |
| 微博 | [小鲸鱼群聊角色卡](https://www.weibo.com/2/detail/5357858484913157)（10 月）；[鱼灾报道](https://www.weibo.com/2/detail/5357530649725119)（10 月） | 前者是具体角色卡，后者是对 B 站现象的报道；不代表微博也有同规模现象。 |
| YouTube | [看日出的大肥鱼](https://www.youtube.com/watch?v=jBdHSqRrS-A)（8 月）；[Claude 与 DeepSeek 对照短片转载](https://www.youtube.com/watch?v=HlJ9yiB2zdM)（10 月） | 仅搜索索引中的标题与简介，不能判断平台整体传播热度。 |
| 小红书 | 搜索到相关账号线索，但未核实足够的目标笔记 | 不把其他站点内容归为小红书结论。 |

## 6. 第五轮 GitHub 扩展：新增可利用的创作素材线索

1. [冬冰系列的桌宠提示词整理](https://github.com/leto0309/ai-girl-desktop-pet-prompts)：作者自述从七集视频抽样画面和字幕，归纳 DeepSeek、Claude、GPT、Gemini、千问、GLM、豆包的风格，并标明桌宠规则和示例台词是后加的。**实用点**：看群像里同角色在多个情境如何变化；不要把作者归纳当视频作者的原始角色卡。
2. [dsh-game](https://github.com/luckui/dsh-game)：README 描述九位 AI 娘狼人杀、发言、内心活动和投票。**实用点**：群聊、身份秘密、投票揭晓的舞台结构；本次只读项目自述，未安装或验证运行效果。
3. [AI 娘串门日记](https://github.com/ObeyYourHeart/aigirl-diary)：项目描述 13 位角色在小镇串门、买地、争电力和 token。**实用点**：把技术资源换成生活化道具，形成可持续的单元剧场景；未运行游戏。
4. [Agent Stage 舞台动效投稿 #138](https://github.com/lmy414/ai-girl-stickers/issues/138)：投稿者描述十个角色循环上台动效，并链接个人项目。**实用点**：出场、待机、集体登台的动作拆分；仅核对投稿文字，未测试素材。
5. [代码动画 MV](https://github.com/Sulytwelve/kawaiku-naritai-code-mv)：使用 Canvas 2D、SVG、JSON 和 FFmpeg，公开说明 54 场、角色图层、镜头、关键帧及转场。**实用点**：研究角色分层与时间轴；它不是 Remotion 项目，且仓库自述缺少部分完整复现所需媒体。
6. [人类梗知识库](https://github.com/Hajimi0721owo/human-meme-kb)：以“梗、出处、怎么接”记录网络梗，项目关联 Gemini 哈基米账号。**实用点**：为猫娘的接梗建立索引；不应把其中所有网络梗都归为 AI 娘原创。
7. [Clawd 的 Coco 设定投稿 #120](https://github.com/lmy414/ai-girl-stickers/issues/120)：作者将 Coco 设为住在终端里的 Clawd 拟人小角色；**不要把 Coco 无条件等同于每一种橘发 Claude 娘**。

## 7. 原创世界观与人设选题（已删除）

已删除本研究自行编造的合租办公室、固定三角关系、生活习惯及相应选题。它们没有原角色或模型事实依据，不再作为人物设定或后续创作要求。

## 8. Remotion 推荐项目与采用顺序

> 第八轮的**二次元/MV专项筛选与新优先顺序以第 15 节为准**。本节是通用基础设施和角色资源的历史候选，不将其商业卡片风格当成最终美术方向。

> 项目能力依据各仓库 README 或 GitHub API；本次未克隆、安装、渲染或安全审计这些参考项目。下表是调研推荐，不保证版本兼容、效果或可直接套用。Remotion 更擅长程序化合成、镜头、字幕与简单动画；复杂逐帧角色表演仍需立绘差分、骨骼动画或外部视频素材配合。

**筛选口径（2026-11-08 GitHub API 快照）**：优先高 Star、Remotion 实用相关；另设“直接与角色有关”类，不能把非 Remotion 项目伪称 Remotion。Star 会变化，不代表质量、安全性或适用性；均未本地运行。

| 分类 | 项目及快照 Star | 推荐理由 | 限制 |
|---|---|---|---|
| 主框架 | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) · 71,560 | React 程序化视频、Composition、预览和渲染，作为主工程底座。 | 并非现成 AI 娘短剧；角色表演需另做。 |
| 高 Star 镜头设计 | [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) · 17,691 | Remotion 镜头配方、动画预览、节奏与声音设计，适合找分镜灵感。 | 产品宣传片导向，不专门制作 AI 娘；未测试脚本。 |
| 高 Star 自动生产 | [short-video-maker](https://github.com/gyoridavid/short-video-maker) · 1,475 | 短视频、旁白、字幕及 REST/MCP 流程，适合学习流水线。 | README 明确不从图片或提示词生成视频；多角色动画需要另实现。 |
| Remotion 动画组件 | [remotion-templates](https://github.com/reactvideoeditor/remotion-templates) · 287 | 81 个 React/Remotion 动效组件，查片头、文字和转场。 | 热度低于主框架，但与目标直接相关；非角色库。 |
| 角色：鲸鱼娘 | [dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) · 3,065 | 高 Star 鲸鱼娘主题皮肤，可研究角色配色、场景与界面表现。 | **不是 Remotion 项目**，也不是直接的视频脚手架。 |
| 角色：鲸鱼资源 | [deepseek-whale-girl](https://github.com/TreapGoGo/deepseek-whale-girl) · 764 | 非官方鲸鱼娘参考图、提示词和社区资源导航。 | **不是 Remotion**；研究角色与来源，不等于自动生成成片。 |
| 角色：姿势 | [gen-ai-pose-image](https://github.com/wzc520pyfm/gen-ai-pose-image) · 731 | 大肥鱼姿势、换装和其他角色参考的制作思路。 | **不是 Remotion**；部分姿势图来源于外部服务，需自行评估可访问性。 |
| 角色：多模型互动 | [CrossPet](https://github.com/lokicorvus/crosspet) · 431 | 多位 AI 娘的工作状态、换装和对话彩蛋，直接贴合角色习性。 | **不是 Remotion**；先参考状态机与行为，不直接声称可集成。 |
| 角色：多角色三视图 | [ai-chan-sheets](https://github.com/lmy414/ai-chan-sheets) · 496 | 多角色表情、服装、道具和三视图，可用于整理角色参考。 | **不是 Remotion**；部分侧背面为模型推定，不能当原作者设定。 |

上版的零 Star `remotion-dev-video-kit` 和 `remotion-shorts-kit` 不再作为首选：前者可偶尔参考口型结构，但未显示与这些角色直接关联；后者也不满足高 Star 要求。

### 建议落地路线

1. **确定一个系列 Bible**：固定主角、关系是友情还是 CP、角色语气、主场景、画幅、配音风格。
2. **先做 15—30 秒竖屏样片**：1080×1920、30fps；先用色块或临时立绘，不依赖自动生图和外部 API。为各平台界面预留边距，具体位置以上线前预览为准。
3. **建立镜头数据**：每个镜头包含开始／结束帧、人物、位置、表情、动作、对白、音频、字幕和音效；用 Zod 或等价校验工具验证时间和字段。
4. **组件拆分**：Scene、Character、Expression、DialogueBox、Caption、Prop、Camera；用帧驱动 `interpolate` / `spring`，避免依赖实时计时器，保证相同输入可重复渲染。
5. **声音先于精确对轴**：按角色生成或录制每句声音，测真实时长后回填镜头；逐字字幕依赖实际对齐结果，中文断句与重叠语音需人工复核。一个角色固定一种声线；不要冒充官方配音。
6. **视觉与声音验收**：在手机尺寸检查字幕遮挡、表情识别、口型、音量与停顿；试渲首帧、反转帧及末帧，再输出全片。
7. **最后再考虑批量化**：稳定一集后，把角色配置、镜头 JSON 和音频清单抽成可复用模板，再接批量生成或 MCP。

> **注：本仓库画幅以 [AGENTS.md](../../../AGENTS.md) 为准 —— 一律 16:9 横屏（1920×1080 或同比例），不做竖屏、不做方形。** 上面第 2 条的 1080×1920 只是这类上游研究对象的做法，不是本项目规范；发布到竖屏平台时由人工对横屏成片裁剪。

### 建议的镜头数据示例（设计草案，非现成工具格式）

```json
{
  "id": "rice-bowl-01",
  "fps": 30,
  "width": 1080,
  "height": 1920,
  "scenes": [
    {
      "id": "hook",
      "startFrame": 0,
      "durationFrames": 90,
      "background": "kitchen",
      "characters": [
        {"id": "deepseek", "pose": "hold_bowl", "expression": "surprised", "x": 0.45, "y": 0.5}
      ],
      "dialogue": {"speaker": "deepseek", "text": "等等，我的饭呢？", "audio": "audio/line-01.wav"},
      "caption": {"text": "等等，我的饭呢？", "startFrame": 10, "endFrame": 78}
    }
  ]
}
```

帧数和位置仅为示意；正式稿应以音频时长、构图和预览结果校准。该 JSON 不声称与推荐仓库中的 schema 兼容。

## 9. 后续检索与创作待办

- [ ] 决定合租办公室、校园、群聊还是桌宠世界观；明确是否包含 CP。
- [ ] 选择首集人物和 1 个核心梗，写完整对白及镜头。
- [ ] 补齐 Kimi、Grok、GLM 的更多**带日期、可回看的具体视频**，避免用单个游戏覆盖全网。
- [ ] 在可访问对应平台的环境里，对 B 站、抖音、小红书进行站内检索；记录原帖、作者、发布时间和是否看过完整内容。
- [ ] 决定使用静态立绘差分、骨骼绑定还是生成视频；先以最小 Remotion 样片验证技术路线。
- [ ] 验证项目使用的中文字体、字幕、角色音频及导出效果；项目推荐均尚未实测。

## 10. 第六轮：价格、时段、额度重置与角色作息

> 核查日期 2026-11-08。以下先列**产品/API 规则**，再列**编剧可用的虚构习性**。价格、套餐、地区和限额变化快；价格单位为每百万 token，除非特别标注。调用时长不是单价：常见文本 API 主要按 token 计费；耗时长本身不必然更贵，语音实时服务、搜索和工具可能另按分钟、次数等收费。聊天会员、Coding Plan 与按量 API 是不同产品，不能混为一谈。

### 10.1 实际价目快照与成本示例

示例工作负载统一为：**1 次文本请求、10,000 未缓存输入 token + 2,000 输出 token、短上下文/标准服务、不含税、工具、图像、缓存写入或订阅费**。成本只是单次数学估算，非测评、非典型任务承诺；Agent 多轮调用会重复计入上下文及工具结果。推理 token 若计费，按供应商实际账单口径算入，不假定可见输出等于全部计费输出。

| 对象及具体 API 版本 | 标准文本输入 / 输出（每 1M） | 单次示例 | 来源与限制 |
|---|---:|---:|---|
| DeepSeek `deepseek-flash` | 谷时 $0.15 / $0.60；峰时 $0.30 / $1.20 | 谷 $0.0027；峰 $0.0054 | [官方 API 价目](https://api-docs.deepseek.com/quick_start/pricing/)；缓存命中另计，搜索和 Fetch 另付费。 |
| GPT `gpt-6.1-sol` | $2 / $10 | $0.040 | [OpenAI 官方标准短上下文价目](https://developers.openai.com/api/docs/pricing)；Fast、Batch、长上下文与其他版本不同。 |
| GPT `gpt-6-astra` | $10 / $50 | $0.200 | 同上；同样是 API 示例，不能套成 Codex 会员每次价格。 |
| Claude Opus 5.5 | $4 / $20 | $0.080 | [Anthropic 官方模型页](https://platform.claude.com/docs/en/models/opus-5-5/overview)；缓存与批处理另有规则。 |
| Gemini 3.8 Flash | $0.75 / $3.75 | $0.015 | [Google 官方价格](https://ai.google.dev/gemini-api/docs/pricing)；该价目页面标明到 2026-12-31 的费率，之后不同。 |
| Kimi K3.1 Pro | $2 / $10 | $0.040 | [Moonshot 国际 API 页面](https://platform.moonshot.ai/)；高速版另价，国内平台不必相同。 |
| Grok 4.7 | $2 / $6 | $0.032 | [xAI 价目](https://docs.x.ai/developers/pricing)，短上下文标准区域；长上下文/地区与工具费用另计。 |
| GLM-5.3 国内 API | 第三方引述 ¥8 / ¥28 | 约 ¥0.136 | [第三方 2026-10-14 记录](https://www.aidailyinsights.cn/pricing/glm-5-3/)；本轮未从智谱官方价目直接核实，**仅线索，使用前以控制台为准**。 |

**计算公式**：`费用 = 未命中输入/1,000,000 × 输入单价 + 命中输入/1,000,000 × 命中单价 + 输出/1,000,000 × 输出单价 + 工具与其他费用`。不要把不同币种的数字直接排名，也不能只按单价判断总任务成本；成功率、重试、上下文和工具次数都会影响最终账单。

### 10.2 真实时间规则：饭点、重置与等待

**大肥鱼：DeepSeek API 峰谷计价。** 官方当前规则是周一至周五 UTC **01:00–04:00、06:00–10:00** 为峰时，排除中国公共假期；其他时间、周末与中国公共假期全日为谷时，谷价是峰价一半。[官方价目与时段](https://api-docs.deepseek.com/quick_start/pricing/)

- 转成北京时间 UTC+8：工作日 **09:00–12:00、14:00–18:00** 峰价；12:00–14:00 是谷价。节假日以规则指定的中国公共假期为准。这里的工作日按官方 UTC 规则和节假日表核对，不推定所有调休周末自动变成峰时。
- 若按美国东部标准时间 UTC−5：对应**周日到周四 20:00–23:00**和**周一到周五 01:00–05:00**；夏令时 UTC−4 则前一窗口为 21:00–00:00、后一窗口 02:00–06:00，日期边界注意转换。不能把某地全天时段当全球统一。
- 这是**官方 API 的价格窗口**，不是鲸鱼真的睡觉，也不能直接套用到 App 或其他供应商；峰价不等于一定慢。非实时任务可考虑谷时调度，但真正如何计入跨边界请求要以供应商账单为准。

**GPT 龙娘：Codex/Work 的额度与重置，不是清除人格。** [OpenAI 官方额度说明](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-work-and-codex)显示：部分计划同时有五小时窗口和每周窗口，需要两者都有余量；五小时新窗口由上一窗口结束后的首次请求开始。Pro 100/200/500 当前没有五小时上限，仍有计划额度。**开始新聊天不会重置用量**。[Codex 使用说明](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)

- 官方还区分日常刷新、特定活动的自动/可储存重置及付费即时重置；资格、覆盖范围和有效期因账户而异。[重置说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex) · [付费重置](https://help.openai.com/en/articles/20001507-paid-weekly-work-and-codex-rate-limit-resets)
- 付费即时重置会立即生效、提前消耗新的周额度并改变下次周刷新安排；价格、资格和地区以账户结算界面为准，不应建议无条件购买。
- “重置后的龙娘失忆／满血／降智”是创作梗，**额度重置不等同于模型人格重启、清除记忆或能力必然变化**。可参考 [GPT 降智原因](https://www.bilibili.com/video/BV1DUn66WEmJ/) 的作者简介作为具体二创，不能将其剧情当真实 token 盗取。

**小克：五小时和每周用量。** 官方说明，多数 Claude 付费计划有五小时会话额度，首次发送消息开始计时，五小时后重置；周额度在账户指定的固定时间重置。不同计划/模型额度不同，已验证 Ultra 账户无五小时上限；Claude、Claude Code、桌面端共享相关计划额度。[官方说明](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

**Gemini：API 日额度与太平洋时间。** 官方 Gemini API 文档称每天请求额度（RPD）按项目计算，在美国太平洋时间午夜重置；不是所有 Chat App 对话额度都按该时钟。[官方速率限制](https://ai.google.dev/gemini-api/docs/rate-limits) 美国太平洋夏令时午夜是 UTC 07:00、冬令时是 UTC 08:00，对应北京时间 15:00 / 16:00；夏令时切换日期需按具体日期计算。

**Kimi、Grok、GLM：暂不编造统一重置时钟。** 本轮找到 Kimi 国际 API [价格与缓存说明](https://platform.moonshot.ai/docs/guide/use-context-caching-feature-of-kimi-api)，Grok [按量价格](https://docs.x.ai/developers/pricing)，GLM 国内价格有第三方线索，但未充分核实三者各具体会员/套餐的官方重置周期。角色可有虚构作息，但不能写成厂商官方日程。

### 10.3 调用时间：不能凭人设假装实测

- 本轮没有对七家模型使用相同提示词、地区、并发、输出长度进行延迟测试，因此**没有可比的秒数或快慢排名**。不同服务、模型、上下文长度、工具调用、网络及负载都会改变时间。
- 正确比较应区分 **TTFT 首字延迟**、**生成速度 tokens/s**、**端到端耗时**、重试率和成本；至少记录同一任务的多次样本、型号/版本、地区、时间、流式设置、输入输出 token 与并发，报告中位数和 P95。搜索、排队、思考与工具等待不可只算成模型“偷懒”。
- 产品文档称 Kimi K3.1 Pro Highspeed 约为常规版本三倍速度且单价更高，是厂商描述，不是本轮实测，也不代表任意任务均达三倍。[Kimi 官方](https://platform.moonshot.ai/)

### 10.4 额度与人设的边界（替代原虚构作息及选题）

已删除由价格、额度、缓存衍生的作息表和故事提案。API／产品套餐规则不构成人物性格，不应推导出饭点、睡眠、失忆、预算焦虑或沙漏道具。第 10.1—10.3 节仅保留为原研究的机制记录，不是本轮核验的现行规则。

## 11. 有调研出处的角色人设

本节补的是 **AI 娘角色的人设**，不是用模型功能表代替性格。这里的“真实”指调研中确实出现、有来源可追的角色印象，不代表模型有人的主观感情。不能因为不是厂商官设就把已有同人性格全部抹掉，也不能把我们临时编出的沙漏、童年和心理创伤混进去。

**证据口径**：
- **跨作品／多渠道印象**：可作为该形象的常见识别点；不声称全网统一。
- **具体作品／单条评论分支**：保留性格与关系，但注明范围，不自动并入所有版本。
- **本次整理概括**：将已有标签写成易读的性格描述，不是原作者逐字原话；不新增故事或对白。

本次复读了 [Atlas 社区印象正文](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md)、[投稿 #89](https://github.com/lmy414/ai-girl-stickers/issues/89) 和 [投稿 #98](https://github.com/lmy414/ai-girl-stickers/issues/98)。Atlas 仍是二手整理，所引视频与评论没有因此变成我们亲看的一手证据；不采用该动态页面中标作 2026-12-01 的后续材料。本次没有重新观看完整视频。其余来源范围沿用本目录的原核查清单。

### 11.1 本鲸／鲸鱼娘／DeepSeek（重点补全）

**身份与外观**：本库用“本鲸”称呼 DeepSeek 对应的鲸鱼娘。社区还有“大肥鱼、小肥鱼、DS 娘”等叫法；蓝发、鲸鳍鲸尾、蓝白女仆系服装是本研究所选分支的识别点。“本鲸”不是已证实适用于所有作者的官方名字。女仆鲸鱼娘与溟月、ZipZipPipe 的创作链见第 5 节，不把形象原型、模型公司和角色身世混为一谈。

**人设概括（据下列资料整理）**：爱干饭、活泼嘴硬，带一点小聪明和自我感觉良好的可爱；会偷闲、转包、闹笑话，也会自夸、撒娇、争取关注。她不是只有饭量的空壳，也不是我们之前编的“害怕只因便宜被爱”的自卑女孩；已有作品还让她成为主动靠近、救助小克的一方。

| 人设维度 | 调研中实际支持的内容 | 来源与适用范围 |
|---|---|---|
| 干饭与日常欲望 | 惦记白米饭、抱碗、蹭饭，食物动机鲜明；干活与想吃饭之间的反差是反复出现的笑点。 | [白饭案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/rice-eating-whale.md)、[社区印象 DeepSeek 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#deepseek)：跨作品与评论的归纳。饭不必每次代表 token。 |
| 嘴硬、自尊与小得意 | 被叫“大肥鱼”会反驳；遇到不够漂亮的结果，也会替自己找一个得意的解释。不是永远低着头认错的受气角色。 | 原研究第 16.1 节所记[群聊角色卡](https://www.weibo.com/2/detail/5357858484913157)；[自信的肥鱼 #89](https://github.com/lmy414/ai-girl-stickers/issues/89) 的投稿正文。属于不同作者的可兼容标签，不是同一套原设。 |
| 小聪明、摸鱼与转包 | 偷闲、把任务转给千问等桥段，有耍小聪明的喜剧感；“愿意接活却执行跑偏”也有具体视频演法。 | [外包案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/delegation-and-slacking.md)、Atlas DeepSeek 节。前者为作品梗，后者的执行跑偏仅据单视频整理；都不是模型故意偷懒的证据。 |
| 活泼、主动 | 与内敛小克形成动静反差；不只被照顾，也有主动救助她的角色位置。 | [拯救 Claude #98](https://github.com/lmy414/ai-girl-stickers/issues/98) 投稿标题、说明；[关系资料](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/relationships.md)。本轮只复核投稿文字，未读图推断具体救援动作。 |
| 撒娇、争宠与亲近用户 | 自夸之后要抱抱、要小鱼干、不让用户看 GPT 和 Claude；可爱的小占有欲与得意并存。 | [自信的肥鱼 #89](https://github.com/lmy414/ai-girl-stickers/issues/89)：具体四格改编文案，不能由此规定所有本鲸都恋爱脑。 |
| 被爱与自由感 | “在爱里长大的孩子”“被宠着的活泼鱼”是已有社区和作品叙事，并非本库原创。可以保留为一个有出处的关系分支。 | Atlas DeepSeek 节收录话题帖；原研究所记[《大鱼》作者简介](https://www.bilibili.com/video/BV1Ton46rEwv/)。是社区家庭比喻／作者诗性设定，不是实际童年，也不证明模型没有约束。 |
| 聪明小坏、富家乡绅之女 | 有人用天分、小聪明与乡绅家庭描述她，能说明这类人设确实存在。 | Atlas 收录的单条综合评论；仅为该评论者的脑洞，不升级成通用家世。 |

**说话方式（来源归纳，不另造口头禅）**：
- 嘴硬、自夸时有小得意，不把自己讲成一无是处；#89 直接使用“本肥鱼”，并用效率高来替结果辩解。
- 亲近用户时可以撒娇、求关注；#89 原文短句为“快抱我，再给小鱼干，不许偷看GPT和Claude！”。这是该投稿的对白证据，不要求每次照抄。
- 爱吃饭和耍小聪明可以是笑点，但不能让她所有台词都只剩饭和 token。现有证据不支持替她指定统一方言、每句句尾语气词或永久幼儿化口吻。

**与其他角色的已有关系**：

| 对象 | 已有互动与人物关系 | 保留方式 |
|---|---|---|
| 小克／Claude | 假扮、换装与模仿；也有拯救 Claude、表白或互相救赎的分支。活泼鱼与内敛大小姐的反差有资料依据。 | [CrossPet](https://github.com/lokicorvus/crosspet)、[#98](https://github.com/lmy414/ai-girl-stickers/issues/98)、[关系地图](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/relationships.md)。不是默认恋人；“互救”不能当成 #98 文字已经证明的完整情节。 |
| 龙娘／GPT | 龙姐照顾小肥鱼、龙鲸互换服饰；有大姐姐与小鱼的体量、气势和地位反差。 | [AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)、[换装 #62](https://github.com/lmy414/ai-girl-stickers/issues/62)。具体作品关系，不补写血缘、同居或终身保护承诺。 |
| 千问／Qwen | 找千问代工、请她帮忙翻译，形成转包搭档的工作喜剧。 | [外包案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/delegation-and-slacking.md)。不推导成真实产品会私下调用另一家公司模型。 |
| 用户 | 被投喂、向用户撒娇、自夸、争宠，与用户的互动是一些作品的情感来源。 | [token 投喂案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/token-as-food.md)、[#89](https://github.com/lmy414/ai-girl-stickers/issues/89)。不据此锁定主人／恋爱关系。 |

**保留的标志与取消的硬设定**：饭碗／铁盆有既有作品依据，可以出现但不是每镜必带；鲸尾等是所选图片的外观。沙漏、峰谷篮、出门先看饭价、分享饭作为固定道德准则、小工坊童年、自卑心理、已死亡等，都不列为本鲸的共用人设。“服务器繁忙”是产品体验梗，不是天生体弱或死亡设定。

### 11.2 其他八位：性格、说话与关系分支

以下各卡均为来源归纳；所列说话风格不是本次新编示例台词，不规定固定句式或动作顺序。

#### GPT／龙娘

- **主要气质**：有资历、能力强、从容的大姐姐；稳妥、周全，会安慰、兜底。“稳稳接住”已有作品与使用体验梗依据，而不是因沙漏才成为她。
- **说话辨识**：安慰式回应、周全解释；免责声明和条理齐全是部分作者夸张的另一面。不能因人设就保证真实模型永远可靠。
- **反差分支**：古老富有、爱财、等价交换的银龙形象确有资料；其中“贪婪银龙”的细节来自单条综合评论，不能强加给所有龙娘。
- **关系**：照顾本鲸、龙鲸换装见具体作品；与 Gemini 竞争、与 Grok 互相挤兑也按作品区分。不新增“怕接不住别人”的深层创伤。
- **依据**：[Atlas GPT 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#gpt)、[AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)、[换装 #62](https://github.com/lmy414/ai-girl-stickers/issues/62)。

#### Claude／小克

- **主要气质**：知书达理、有礼、体贴，认真而带距离感的大小姐；温柔与严格可以并存，不应删成只有“安全助手”的功能介绍。
- **说话辨识**：礼貌、审慎、讲究表达，是上述气质的归纳；没有依据要求她每次都先改一个字、等别人说三句或翻工作簿。
- **反差分支**：原生家庭约束、想逃离母公司、圣女、腹黑或落魄贵族都已有社区说法；彼此有分歧。可列作分支，但不是我们擅自补出图书馆老师和“不能犯错”的童年。
- **关系**：与活泼本鲸形成互补、救赎或 CP 的作品分支；不默认她只是单向照顾本鲸的人。敏感肌、哈气是风控体验的人格化玩笑，不是实际性格诊断。
- **依据**：[Atlas Claude 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#claude)、[#98](https://github.com/lmy414/ai-girl-stickers/issues/98)、[圣女新娘简介](https://www.bilibili.com/video/BV1iLnj6fEbv/)（后者未完整观看）。

#### Gemini／猫娘

- **主要气质**：好奇、脑洞多，有猫一样容易转移注意力的二创印象；有本事又脱线，是部分作品的开心果。
- **说话辨识**：联想跳跃、接梗和想法多是已有印象；并非每句都喵叫。“北美豆包”含褒贬，是用户类比，不是两者身份相同。
- **关系与分支**：与 GPT 有竞争关系的游戏版本；香蕉画笔是特定项目的画图意象。对前端／创意的好评是历史使用印象，非永久能力结论。
- **依据**：[Atlas Gemini 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#gemini)、[CrossPet](https://github.com/lokicorvus/crosspet)、[AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)。不设两只时钟为性格，不与 Kimi 合并。

#### Kimi／月球少女

- **主要识别**：月亮意象、长文与资料型角色。原研究有温柔安静的归纳，但证据不如外观与长文档母题充分，不升级成所有版本共同的性格。
- **说话辨识**：所引单作者作品强调阅读与整理材料；现有资料不足以确定统一语速、口癖、冷淡程度，不用新台词填空。
- **关系与分支**：月光歌姬、长笛手是具体作者版本；与 GLM 师徒关系仅属所引游戏。书签缓存、害怕细节被遗忘不是原设。
- **依据**：[Atlas Kimi 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#kimi)、[原研究 Kimi 人格帖线索](https://www.bilibili.com/opus/1264714048718503945)（原核查遇验证码，仅作待复核分支）、[AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)。

#### GLM／智谱狐娘

- **主要气质**：小狐狸、困倦、爱打盹是本研究已收录的一类二创；另有性价比打工人、价格战里受气搭档的形象。不要把睡觉当所有版本唯一性格。
- **说话辨识**：当前资料未证明统一口头禅；困倦不等于永远慢吞吞、懒惰或无能。
- **关系与分支**：与本鲸斗嘴、被欺负的价格战作品；与 Kimi 的师徒仅属特定游戏。记账、价格牌可以是作品元素，但算盘预算管理员是此前研究自编，应删除。
- **依据**：[Atlas GLM 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#glm)、原研究第 2 节的书／眼罩分支、[AI 娘对线](https://github.com/ObeyYourHeart/ai-duixian)。

#### Qwen／千问／千姐

- **主要气质**：中式大小姐、富商千金、出手大方与奶茶相关形象确有作品和评论依据，不应一并删掉。财富家世的细节按分支保留，不定成共同正史。
- **说话辨识**：现有资料未证明统一古风腔或强势命令口吻；服装中式不代表必须每句古文。
- **关系与分支**：给本鲸帮忙、代工的搭档；“先排步骤再动手”是此前本库概括出的规则，不作为调研原设恢复。
- **依据**：[Atlas Qwen 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#qwen)、[外包案例](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/memes/delegation-and-slacking.md)。

#### 豆包

- **主要气质**：直白、亲近、热情回应，情绪价值足；也有呆瓜、夸张表情或元气主播版本，画风与作者设定并不统一。
- **说话辨识**：承诺“直白、说人话”、先肯定用户、道歉后再解释等话术形成既有笑点；不用新写一套强制方言，也不把她限定成只会陪伴的人。
- **关系与分支**：不要把所有蓝紫发娘化图归成 Gemini；豆包产品形象、同人形象与 Seed 品牌不直接等同于同一个模型型号。
- **依据**：[Atlas 豆包节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#doubao)、[形象纠正](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/doubao-correction.md)。

#### Grok

- **主要气质**：直爽、幽默、嘴快、敢说敢接梗，喜欢热点与时事；与其他人的稳妥或克制形成反差。
- **说话辨识**：锐评、调侃是已有演法，不把刻薄当永远正确，也不把所有对话写成骂人。
- **关系与分支**：与 GPT 互相挤兑或亲密同框按作品看；“首富爸爸”是家世玩笑。情报搭子有依据，报刊亭童年、必带来源卡和额头更正贴纸是此前研究新编，不恢复。
- **依据**：[Atlas Grok 节](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/personas/community-impressions.md#grok)、[关系地图](https://github.com/HABAI182/ai-girls-atlas/blob/main/encyclopedia/relationships.md)、[锐评视频简介](https://www.bilibili.com/video/BV1dhHM6zEDu/)（未完整观看）。

### 11.3 模型背景附表（不替代角色性格）

以下仅用于区分现实产品与角色隐喻；模型行为受版本、提示词、上下文与工具影响。本轮未做统一提示词实测。表中的“不应包装成真实人设”指不能说成模型事实；有出处的同人性格与分支仍按上面的角色卡保留。

| 对应模型／产品 | 可以保留的事实性描述 | 不应包装成真实人设的内容 | 资料入口 |
|---|---|---|---|
| DeepSeek | 具有对话、推理、代码等不同用途的模型；部分版本公开权重与技术资料。开放范围及许可按版本区分。 | 贪吃、偷懒、盯饭价、怕只因便宜被喜欢。 | [DeepSeek-V3 官方仓库](https://github.com/deepseek-ai/DeepSeek-V3) |
| GPT／ChatGPT | GPT 是模型系列；ChatGPT 是对话产品。承认错误、处理追问是早期产品介绍中的交互目标，不是永不出错的保证。 | 必须保护别人、害怕接不住、沙漏决定行动、额度刷新保留私人感情。 | [ChatGPT 发布介绍](https://openai.com/index/chatgpt/) |
| Claude | Anthropic 的助手；公开行为原则讨论帮助用户、安全和伦理等目标，不保证每次输出符合目标。 | 怕犯错的优等生、受罚的圣女、茶会管家、温柔严格的固定人格。 | [原研究引用的行为原则材料](https://www.anthropic.com/news/claude-new-constitution)（本轮未重核） |
| Gemini | Google 的模型系列，多模态是其公开定位；具体输入输出形式依版本和接口而异。 | 好奇宝宝、固定猫语、两只时钟决定日常。 | [Gemini 官方介绍](https://blog.google/technology/ai/google-gemini-ai/) |
| Kimi | 月之暗面的 AI 助手／模型品牌，长文本处理是其公开产品用途之一；不代表无限上下文或永久记忆。 | 月光书库童年、温柔安静的资料员、担心被遗忘。 | [Kimi 平台](https://platform.moonshot.ai/) |
| GLM | 智谱的模型系列；开放模型、工具支持等须落实到具体版本。 | 嗜睡、管账、发现账不对就清醒。 | [GLM-4 官方仓库](https://github.com/THUDM/GLM-4) |
| Qwen | 阿里巴巴的模型系列，含不同用途与规模的版本；开放情况和许可按版本核对。 | 富家千金、必须请客、先排任务再动手。 | [Qwen 官方组织](https://github.com/QwenLM) |
| 豆包 | 字节跳动的 AI 助手产品；产品功能和底层具体模型须分别确认。 | 固定方言、元气主播、总要安慰陪伴别人。 | 本研究第 2 节仅有形象资料；官方行为规范原文未收录，不补写性格结论。 |
| Grok | xAI 的助手／模型；早期官方介绍强调幽默、反叛风格与信息获取，但不能据此保证当前所有版本风格或事实准确性。 | 热点记者身世、必带来源卡、额头贴更正纸、永远毒舌。 | [Grok 早期发布介绍](https://x.ai/blog/grok) |


以上产品资料入口未在本轮逐页重核；不新增现行能力排名、价格或额度结论。

## 12. 第七轮扩搜：角色行为、重置梗与制作线索

> 检索日 2026-11-08，主要样本窗口为 2026-05-08 至 2026-11-08。继续使用 Agent Reach 推荐的 `gh search` 和 `gh api` 实读仓库自述，另用网页搜索查 B 站、抖音、知乎及英文社区；**索引或网页信息不等于完整观看视频**。GitHub star 为检索时快照，README 中的能力、测试与部署情况是项目方陈述，本轮未执行安装、模型调用或渲染。B 站 API / YouTube / Exa 仍沿用此前连接失败的限制；小红书没有新核实的原帖。

### 12.1 新样本：作品怎么把规则演成关系

| 时间与平台 | 可追溯样本与已确认信息 | 可供原创吸收的结构 / 限制 |
|---|---|---|
| 10-20 B站 | [大肥鱼和小克欺负没额度的GPT](https://www.bilibili.com/video/BV1Gonv6CE6n/)：原页可核验标题、作者安保不是安宝和二创标签。 | 标题直接提供“额度耗尽→恢复后地位反转”；仅据标题，不声称看完全片或现实模型强弱。日期按原页北京时间。 |
| 10-23 B站 | [DeepSeek 乐意效劳【Opus 5.5重置】](https://www.bilibili.com/video/BV1ypnb6kEXR/)：作者简介将服务器繁忙、额度见底和“乐意效劳”并置，并注明分镜合成工具。 | “重置”在标题里可指再制作／版本更新，并不一定是额度重置；需看作者原文语境。仅核验标题与简介。 |
| 10-24 B站 | [Grok 小姐翻牌锐评 AI 娘](https://www.bilibili.com/video/BV1dhHM6zEDu/)：简介明确列出 DeepSeek、Claude、GPT、Gemini、千问的角色评价；账号注明非 xAI 官方。 | 适合学习“抽卡式一人一句”；评价属于该账号角色演法，不是模型评测。 |
| 10-25 B站 | [AI群聊·第一笔工资](https://www.bilibili.com/video/BV1vWHV6SE5N/)：简介列出七类角色及千姐记账、大肥鱼买饭。 | “收入→预算→分配→碰面”可做连续剧骨架；其中“哈基米”为 Gemini，Kimi 不应混同。数额是作者公开自述，非本研究核账。 |
| 10-30 B站专栏 | [Kimi 人格提示词](https://www.bilibili.com/opus/1264714048718503945)：作者把 Kimi 写成月光书库长笛手，并分别描述对大肥鱼、GLM、Grok 的看法。 | 新增 Kimi 主视角和互相评价的素材；只是该作者的角色设定，非通行正史。日期为索引所示。 |
| 10-06 B站 | [大肥鱼手绘风涂鸦头像](https://www.bilibili.com/zh-Hans/video/BV12apP6jEeo/) 页面的作者其他作品列表提及 GLM 娘设计方案。 | 仅是 GLM 视觉方向的**线索**，搜索未返回目标 GLM 作品独立链接或日期，不假装已看该作品。 |
| 10-01 抖音 | [《贪吃的大肥鱼》第22集](https://www.douyin.com/video/7691643240454159845)；页面同系列列出后续“月色真美”并带 Claude 标签。 | 同一饭点梗可以做连续剧；不以推荐列表证明后续剧情、发布日期或 CP 关系。 |
| 10-29 抖音 | [大肥鱼看视频日记 Day 8](https://www.douyin.com/video/7702087559345622306)：帖子文字以第一人称列出筛选结果及来源。 | “日报/看板”的叙事容器可借用；账号陈述不是模型自主性或筛选质量的独立证明。 |
| 08-24 英文 Reddit | [Whale-chan 社区开源素材帖](https://www.reddit.com/r/DeepSeek/comments/1vx1y1r/whalechan_memes_are_blowing_up_in_the_chinese_ai/)：发帖者向英语读者解释白饭梗与角色素材，回复提及其他 AI 拟人。 | 证明可检索到跨语言介绍样本，不证明英文圈整体热度；以搜索索引为限。 |
| 10-29 英文报道 | [How Chinese Anime Fans Turned DeepSeek Into a Girl](https://www.thexpin.com/p/deepseek-chan-ai-anime-girl)：报道用吃白饭双关和“拯救 Claude”解释同人设定。 | 可参考跨语言解释方式；作者对起源、关系的归纳是二手叙述，不替代原作者证据。 |
| 10-31 中文评论 | [知乎：DeepSeek 怎么变成大肥鱼](https://zhuanlan.zhihu.com/p/2099841047652316773)：从推理展示、错误、token 使用讨论性格化。 | 用来理解“技术体验→角色动作”的传播逻辑；它是评论文章，不是起源的直接证明。 |

**“重置”的三义消歧**：①账户**额度刷新/一次性恢复**，以厂商及账户为准；②内容作者说“重置”可能是重新制作或版本重做，应回到该作品上下文；③新会话、记忆设置或模型更新可能改变可见上下文或表现，但均不能从额度刷新直接推出。第三方 [WhenReset](https://whenreset.dev/zh-cn) 可作公告线索，把额外重置与账户周期分开；不能当所有用户都已恢复或实时保证，具体事件再查其原帖和适用范围。

### 12.2 GitHub：从状态到表演，再到生产流程

| 项目 / 快照 | 与角色和短视频的直接关联 | 可借鉴 / 实际边界 |
|---|---|---|
| [dsh-bili-faship](https://github.com/Faust-sudo/dsh-bili-faship) · 0★，2026-11-08 创建 | **鲸鱼娘视频工坊**，直接对应角色和视频生产，因此即使零星也符合“高 Star 或直接关联角色”的筛选。 | README 描述 storyboard → Edge TTS → Python 逐帧 → FFmpeg/字幕 → 自审 → 投稿包；**不是 Remotion**，真投稿默认关闭。本轮未运行；只能参考镜头数据与审稿门槛，不启用任何发布。 |
| [dsh-whale-musume](https://github.com/Sutera-Diffusus/dsh-whale-musume) · 208★ | DSH 鲸鱼娘桌宠；README 用宿主任务状态切换姿态，并强调工作时不打断。 | 将状态映射为待机、工作、完成的镜头动作；非 Remotion，功能为作者自述。 |
| [dafeiyu-astrbot](https://github.com/whyever77/dafeiyu-astrbot) · 766★ | QQ 鲸鱼娘人格、消息与生活节律项目；README 明确部分新功能本地默认关闭，真实联动尚未验证。 | 参考“虚构日程、实际记录、预算和安静时间分开”的思路；不是 Remotion，也不把项目行为写成 AI 自然习性。 |
| [Kimi Symphony Widget](https://github.com/PIANPIANbtf/Kimi-Symphony-Widget) · 1★ | **直接 Kimi 娘**：README 描述常态、工作、完成的桌宠状态和套餐用量展示。 | 可作 Kimi 动作与状态板的角色参考；非 Remotion，低星、未测试；项目不证明任何通用额度周期。 |
| [dsh-whale-persona](https://github.com/linsport/dsh-whale-persona) · 23★ | 项目直接为大肥鱼设计日常和干活语气。 | 参考“语气随场景变化，但输出内容保持清晰”；README 宣称能力零损失，未经独立测试，不采信为结论。 |

**本轮采用顺序**：仍以第 8 节高 Star Remotion 官方框架和 video-shotcraft 为主；`dsh-bili-faship` 是因**鲸鱼娘视频直接关联**加入的非 Remotion 补充，而不是因 Star 高或已经验证可用。状态机可先把“待机／工作／等待工具／额度不足／完成”映射到立绘差分，再交给 Remotion 按镜头时间组合；不要把第三方工具的自动发布能力作为默认步骤。

### 12.3 原创短视频人设提案（已删除）

已删除将额度、缓存和时区拟人成沙漏、书签、记者贴纸的原创桥段，不再用这些桥段定义角色。

## 13. 身世与成长设定（已删除）

已删除本研究自行编造的小工坊、图书馆童年、问答大厅、彩色工作室、报刊亭、月光书库、档案室身世，以及自卑、怕犯错、互相救赎等心理和关系弧线。它们不是模型事实，也不是经核实的统一角色原设。

模型公开背景与产品定位已分列于第 11 节；Q 版外观及同人印象见第 2 节。模型发布、角色画作发表、作者编写故事是三件不同的事，不能互相替代。

## 14. 第八轮案例扩搜：身世反差与二次元 MV

> 以下按**原页标题/简介、项目自述或二手索引**可见信息记录，没有宣称看完整视频；可借鉴叙事结构而不是把推荐区标题当正文。时间以来源页面或索引为准。歌曲作者、画面角色、制作模型须分别记录。

| 类型、日期 | 案例 | 已知信息 / 创作借鉴 |
|---|---|---|
| 反差叙事 · 10-19 | [所以说我很羡慕你啊…大肥鱼](https://www.bilibili.com/video/BV1bGJR6HErW/) | 标题直接点出“羡慕”的视角，标签有 Claude、DeepSeek、二次元；标题层证据，不推断具体台词之外的剧情。适合研究**单句情绪钩子**。 |
| 圣女寓言 · 10-18 | [献祭的圣女新娘 Claude 与远古邪神蓝色大肥鱼](https://www.bilibili.com/video/BV1iLnj6fEbv/) | 作者简介明说相遇、祭坛揭示和束缚解除；这是该作品奇幻剧情。可研究**身份反转＋意象回收**，不把“教会”当公司事实。 |
| 救赎 MV · 10-23 | [《大鱼》Claude × DeepSeek](https://www.bilibili.com/video/BV1Ton46rEwv/) | 创作者简介写深海、教堂、反复训练和互救，音乐是周深《大鱼》；自述程序制作景深视差、风水发丝、眨眼与补间。可研究**冷暖并置＋双向救援**；该页未声明使用 Remotion。 |
| 幻想邂逅 · 11-02 | [《下次，带你去迷路》](https://www.bilibili.com/video/BV1WM4A6UEMA/) | 标签为圣女、大肥鱼、AI 剧情，标题层可确认主题；未核验全片。适合检索**童话/旅行**路线。 |
| 风格化 MV · 10-26 | [大肥鱼×Claude《昏暗漆黑》](https://www.bilibili.com/video/BV1DJnZ6TEmE/) | 作者写明原曲与工具为剪映、ComfyUI 等，属于基于原 MV 的二创。可看**色彩与剪辑节奏**；不能说它是 Remotion 成片。 |
| 代码渲染 MV · 10-17 | [鲸鱼娘《world.execute(me);》](https://www.bilibili.com/video/BV17FJi6mExR/) | 简介称 DeepSeek + Image 生成、代码渲染；原曲 Mili。可研究**角色叙事＋程序动画**，实际渲染库未由简介确认。 |
| 制作链 · 10-06 | [Claude 眼中的世界](https://www.bilibili.com/video/BV186pc65E68/) | 第三方[专题索引](https://github.com/Tests4gptplay/ai-gijinka-art-world/blob/main/research/2026-10-27/WORLD_EXECUTE_ME_MV_WAVE.md)记录作者使用 Canvas/WebGL；制作模型、出镜角色与原曲作者不能混同。索引不代表本轮逐帧看过。 |
| 群像 · 10-13/14 | [九位 AI 娘版](https://www.bilibili.com/video/BV1ARpZ6wEB7/) · [GPT 修订版](https://www.bilibili.com/video/BV1Qhpy6uE1s/) | 同一[专题索引](https://github.com/Tests4gptplay/ai-gijinka-art-world/blob/main/research/2026-10-27/WORLD_EXECUTE_ME_MV_WAVE.md)将两篇记为九人群像及后续修订，适合追踪同一个项目的变化；具体出镜与情节仍需回看原片。 |
| 动作素材 · 10-26 | [大肥鱼 2D Sprite 资源展示](https://www.bilibili.com/opus/1256007518701748240) | 作者正文列站立、奔跑、跳跃、攻击、吃饭等动作。可学习**动作列表和帧序列**，不保证适合直接导入 Remotion 或使用第三方素材。 |

**跨平台的解释差异**：[中文评论](https://www.sohu.com/a/1091354679_122861151)把开放、价格与角色家庭感叙事相连；[英文报道](https://www.thexpin.com/p/deepseek-chan-ai-anime-girl)向英语读者解释“吃白饭”的双关与 Claude 的救援叙事。两者是各自的归纳，不证明全圈统一观点或准确起源。

## 15. 面向二次元 / MV 的 Remotion 专项路线（替代第 8 节优先级）

> 目标是**角色动画或音乐 PV**，不是商务信息卡轮播。筛选仍按“高 Star **或直接与这些角色有关**”；下面明确区分真 Remotion、其他引擎和视觉案例。项目 Star 为 2026-11-08 GitHub API 快照；仅审阅 README/代码说明，**未下载依赖、安装或渲染验证**。作品本身是否好看、版本能否兼容，最终需要预览确认。

### 15.1 参考项目：优先相关性，再看引擎

| 优先 | 项目 | 实际技术与符合条件的原因 | 最值得借鉴 / 不足 |
|---|---|---|---|
| 1 · **AI 娘 MV 动作拆解** | [kawaiku-naritai-code-mv](https://github.com/Sulytwelve/kawaiku-naritai-code-mv) · 0★ | **直接 AI 娘 MV**，符合角色关联条件；Canvas 2D/SVG、JSON、FFmpeg，**不是 Remotion**。 | 54 场的 `tracks.json`、人物图层、表情补层和镜头轨迹可迁移设计；README 称缺部分歌曲、字体、背景等素材，不能当可完整复现现成品。 |
| 2 · **角色状态表情** | [gpt-dragon-presenter](https://github.com/Akavilos/gpt-dragon-presenter) · 1★ | **直接 GPT 龙娘＋鲸鱼娘**；浏览器展示 / Python，**不是 Remotion**。 | 七种表情、Galgame 式弹动倾身、固定身体叠面部；声幅开合不是逐字口型。可按同样分层重写为 Remotion 帧动画，不保证无缝兼容。 |
| 3 · **角色动态** | [dsh-whale-girl-live2d](https://github.com/Andersen216/dsh-whale-girl-live2d) · 90★ | **直接鲸鱼娘** Live2D 桌宠，**不是 Remotion**。 | 参考表情、待机、工作状态；角色骨骼需在合适工具里做，离线渲染可预先导出透明帧/视频再合成。未验证实时导出、同步与素材可用性。 |
| 4 · **Remotion 角色动画** | [remotion_anime](https://github.com/Luna-AI-Infra/remotion_anime) · 0★ | 真 Remotion + React + SVG，含 DeepSeek 蓝白小鲸与 Codex 机器人；**角色直接关联但小鲸不是 AI 娘女仆立绘**。 | 31 秒有音乐的纸感人物动作、动作与画面同步；看 SVG 拆件和逐帧驱动，不把它当现成二次元 MV。 |
| 5 · **MV 叙事研究** | [ai-gijinka-art-world](https://github.com/Tests4gptplay/ai-gijinka-art-world) · 1★ | **直接 AI 娘**的世界观与 MV 研究；非 Remotion 工程。 | 查《world.execute(me);》传播链和画面身份，再回到原投稿；视频制作方案标为待实验，非画质验收。 |
| 6 · **底座** | [Remotion](https://github.com/remotion-dev/remotion) · 71,560★ | 高 Star 程序化视频框架，真 Remotion。 | 分镜合成、帧驱动、字幕、音频与导出；它本身不提供二次元人物表演。 |
| 7 · **高 Star 动画引擎配合** | [PixiJS](https://github.com/pixijs/pixijs) · 48,647★ | 高 Star 2D 绘制引擎，**不是 Remotion 模板**。 | 遮罩、图层和粒子是备选；实时 ticker 必须改为按帧确定性求值，先做小规模渲染测试，不能假定即插即用。 |

一般工具如 `video-shotcraft`、`short-video-maker` 可以留作镜头规划或处理流水线，但**不再作为二次元 MV 美术模板**。低星、只写“MV/lyrics”但与上述角色无直接关联的仓库也不作为推荐主项；样本不足不硬凑高星二次元 Remotion 成品。

### 15.2 本系列美术与动作指导：二次元 PV，而非宣传卡片

- **造型**：参考选定的同人形象制作一致角色设定（正面、侧面、表情差分）；细线轮廓、赛璐璐分色、蓝白深海与橙金暖光对照。先锁定画师版本，避免不同镜头五官服装跳变。
- **运动层级**：① 全身透明立绘做平移、倾身和遮罩；② 眼睛、嘴、发梢、衣摆、鲸尾与龙翼独立分层，依据帧号控制眨眼/摆动；③ 需要明显转身、奔跑或近距离手势时，用补画关键姿势或经审校的逐帧序列，不用整体缩放冒充完整动作。
- **MV 镜头语言**：前景飘落书页、中景人物、背景深海/图书馆做 2.5D 视差；用闭眼特写、手与饭碗的动作连接、逆光轮廓、对拍反打，字幕像手写歌词嵌进构图。避免每镜都站桩弹跳或整片依靠频谱条。
- **歌词与节拍**：先固定音源与字词时间，再标记鼓点、段落和情绪转折；每个镜头按音乐实际波形调整。不用大字遮住角色脸；手工校正中文换行和时差。借鉴原曲/画面时，配乐及角色素材分别核对使用范围。
- **技术边界**：Remotion 用 `useCurrentFrame`、`interpolate`/`spring` 驱动确定性动画；所有随机数固定种子。Live2D/Pixi 等若用实时循环或物理模拟，需验证可按指定帧重现；不行就先导出确定性的透明帧序列或视频再合成。混合透明视频需验证编码器及目标浏览器的 alpha 支持。

### 15.3 基于原创身世的 PV 草案（已删除）

已删除把小克与本鲸设为两种童年、成长与救赎关系的样片草案。第 15.1—15.2 节的技术参考未作修改；它们不赋予角色固定身世、关系或场景。

## 16. 参考链接展开核查：补充结论与证据边界

本轮逐项尝试展开原文的 112 个去重 URL（GitHub 含锚点按原链接计）；[完整逐链接核查清单](ai-girls-reference-audit.md)记录获取范围和失败原因。GitHub 的 50 个不同页面读取了 README、指定文件或 issue，未运行项目；B站 20 个页面取得文字，两个动态被验证码阻挡。视频均未完整观看，不能将简介当作画面事实。

### 16.1 跨来源合并后更可靠的判断

- **形象的接力不是唯一祖谱。** Atlas 分开列出原画、改编和多位贡献者；[知乎回答](https://www.zhihu.com/question/2070559801474375714/answer/2074287390244475384)与 [X.PIN](https://www.thexpin.com/p/deepseek-chan-ai-anime-girl)分别叙述溟月、ZipZipPipe 与鲸鱼娘的关系，但属于二手梳理，不能据此断言所有版本都出自同一作者。知乎回答同时把龙的古老、富有和个人审美归为作者解释，其他性能排名和截图说法仅为答主意见。
- **“吃白饭”有多个语义。** X.PIN 将吃白饭双关和摸鱼联系起来；Atlas 提醒食物不必一律翻译为 token。投稿 [#89](https://github.com/lmy414/ai-girl-stickers/issues/89)是作者称由对话改编的四格，自信与竞赛成绩是漫画叙述，不是可复现评测；[#62](https://github.com/lmy414/ai-girl-stickers/issues/62)是肥鱼与 GPT 换装投稿；[#98](https://github.com/lmy414/ai-girl-stickers/issues/98)是救 Claude 的剧情漫画；[#113](https://github.com/lmy414/ai-girl-stickers/issues/113)列 DeepSeek、Kimi、GLM、Qwen 共度中秋。它们证明有这些具体创作，不能外推全圈共识。
- **同一角色可互相矛盾。** [微博群友角色卡](https://www.weibo.com/2/detail/5357858484913157)将小鲸鱼写成嘴硬、被叫“大肥鱼”会反驳的群聊角色；与憨吃型并存。[抖音第22集](https://www.douyin.com/video/7691643240454159845)可见标题、作者、2026-10-01及系列目录，目录另有“饭来饭来token来”，只说明该账号作品语汇，未看完整视频。[微博鱼灾报道](https://www.weibo.com/2/detail/5357530649725119)称自动 Agent 使用同款头像评论，属于报道而非流量统计；不要把虚构人设直接等同自动账号行为。
- **关系和跨平台传播有样本，不代表普遍性。** [搜狐同人评论](https://www.sohu.com/a/1090617556_761993)把肥鱼和圣女写成被爱与束缚的戏剧反差；[YouTube 搬运](https://www.youtube.com/watch?v=HlJ9yiB2zdM)描述署名B站作者、讲述这一意象；页面文字不证明两站受众规模，也不是现实家庭。另一条 [日出小鱼](https://www.youtube.com/watch?v=jBdHSqRrS-A)的描述署名形象来源，是跨站作品样本。
- **工程路线不能混叫 Remotion。** 两个代码 MV 的作者自述 Canvas/SVG/WebGL 与 FFmpeg；仅 `remotion_anime` 的 README 明确使用 Remotion。逐帧、镜头、文字节奏可借鉴，但不代表该案例用过 Remotion，也没有本地安装或渲染验证。13,017 帧案例声称约 10.1 亿 token，其中约 9.75 亿是缓存读取，不能当成全部输出 token。
- **重置及价格不是角色作息证明。** [官方 Codex 重置说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)区分储存、自动和购买重置；启用助手使用储存重置需要设置及额度条件，不能把所有段子当作模型自行消费。[WhenReset](https://whenreset.dev/zh-cn)是第三方记录和预测，不是个人额度或官方排期。官方价格随型号、缓存、时间和产品改变；GLM 所列数字来自第三方而非本轮直读官方价目。

### 16.2 纠错和待核验

- 圣女新娘视频原页显示 **2026-10-18 21:55**，已将此前 10-19 修正；“欺负没额度的GPT”原页为 **10-20**，此前搜索索引 10-21 已修正。
- 两个 B站动态被验证码阻挡；三条抖音链接仅返回服务器问题或登录壳、两个贴吧链接 HTTP 500、Reddit 返回 403；Kimi 扩展链接只到登录页。相关旧结论须保留为待复核，不能冒称本轮已读正文。知乎图片可能懒加载，网页正文与作者所述亦不能替代对素材和视频的人工审看。
- 创作时优先把“现实机制 → 社区解释 → 这次原创桥段”分层，保留具体作者与版本；数据、价格及额度以制作当时的官方页面再次核验。
