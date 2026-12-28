# 业界参考与取舍

调研时间：2026-12。以下只记录对各官方文档/指南的观察，以及 ORION 采用/不采用哪一部分。外部链接可能随产品更新变化，引用时以本文概括的模式为准，不照搬其具体文案。

## 1. Diátaxis（四型框架的来源）

- 地图：<https://diataxis.fr/map/>；How-to：<https://diataxis.fr/how-to-guides/>；Reference：<https://diataxis.fr/reference/>；Explanation：<https://diataxis.fr/explanation/>。
- **核心观点**：
  - 四型由两根轴划分：服务学习 vs 应用、偏向行动（Tutorial / How-to）vs 偏向描述（Explanation / Reference）。四型各有清晰期待，混在一起会让每种需求都得不到满足。
  - Diátaxis 明确指出「围绕产品功能来组织文档很少成功」——所以本 skill 强调：功能块用于盘点，最终页面按四型的组织轴重排（Reference 跟产品结构、How-to 跟用户目标、Explanation 跟概念、Tutorial 跟学习路径）。
  - How-to 是**目标导向**的指引，不是「操作机器」的清单；好的标题如 *How to calibrate the radar array*，而 *How to build a web application* 不是 How-to（太开放）。How-to 不教概念、不穷举参考，需要时链接出去。
  - Reference 只描述（austere、可查、中立），按产品自身结构组织；可以举例但「只描述不指导」，需要操作时链接 How-to。
  - Explanation 是理解导向、适合离开产品时阅读；解释背景、选择与替代方案，不包含指令与字段清单。
- **ORION 采用**：四型分工、标题范式、Reference 按界面结构、How-to 按用户目标、Explanation 讲取舍、Tutorial 单一路线。
- **ORION 加严**：四型不放在同一篇里做「小节」；跨型内容用链接与导航页，不混写正文。

## 2. Dify Docs（AI 应用平台）

- 索引：<https://docs.dify.ai/llms.txt>；中文云文档目录：<https://docs.dify.ai/_llms/zh/cloud.txt>。
- 页面示例：
  - Agent 概览：<https://docs.dify.ai/zh/cloud/use-dify/build/new-agent/overview.md>
  - 构建 Dify Agent：<https://docs.dify.ai/zh/cloud/use-dify/build/new-agent/build.md>
  - HTTP 请求节点：<https://docs.dify.ai/zh/cloud/use-dify/nodes/http-request.md>
  - 模型供应商：<https://docs.dify.ai/zh/cloud/use-dify/workspace/model-providers.md>
- **观察**：
  - 导航按用户工作流阶段组织（使用 Dify → 编排 / 发布 / 监控 / 集成 / 工作空间），节点、Agent、知识库等各有清晰入口，而不是按设置页面逐项枚举。
  - 很擅长「先讲作用与选择」：Agent 概览用「AI 员工」类比，先区分 Dify Agent 与外部 Agent、能力与任务、两种用法（独立使用 / 工作流中），再链接到操作页；模型供应商页开头先说明额度与自带密钥两种路径及权限警告。
  - 操作页（构建 Agent、模型供应商）按用户任务分小节，并在相关步骤旁用 Warning/Tip 标出费用、数据被改写、密钥管理、重试副作用等风险。
  - 节点页（HTTP 请求）是一份「节点说明书」：用途开头 → 方法 → 配置（变量替换/超时/认证/正文）→ 文件处理 → 重试警告 → 响应处理。它包含大量参考型内容（方法、选项、超时定义），也包含警告与操作提示，**不是按 Diátaxis 分型的**。
- **ORION 采用**：入口按用户阶段/能力组织；每个模块用一小段直白的作用/选型说明开头；重要风险就地提示；为配置项写清「什么时候选什么」。
- **ORION 不照搬**：不把节点/模块页写成一份混合大页。Dify 的节点页适合开发者按节点查阅，但在 ORION 里同一个配置块同时服务「想理解为什么」「想查某个按钮」「想完成一件事」三类读者，混写会让只想要步骤的人穿过大段参考、只想要按钮说明的人翻教程。我们拆成 Explanation / Reference / How-to 并互链。

## 3. GitHub Docs（企业开发者平台）

- 内容模型总览：<https://docs.github.com/en/contributing/style-guide-and-content-model/about-the-content-model>
- 分型说明：<https://docs.github.com/en/contributing/style-guide-and-content-model/concepts-content-type>、`how-to-content-type`、`reference-content-type`、`tutorial-content-type`、`about-combining-multiple-content-types`（同一路径前缀）。
- **观察**：
  - 明确区分概念（帮助理解）、参考（使用时查阅，多用表/列表、标题为名词短语）、如何做（最少必要步骤，开头通常只有 1–2 句介绍，可链接概念/参考/后续教程）、快速开始、教程、排错等类型。
  - How-to 面向任务，标题用动名词/任务短语，包含可预期结果；同一设置的正反操作若步骤相同且无特殊影响，不重复写两篇。
  - Reference 既可独立成篇（大主题），也可作为程序性/概念文章里的参考小节（小范围，如支持的语言列表）。
  - GitHub **允许**在长文章里组合多种内容类型来给复杂任务提供上下文（`about-combining-multiple-content-types`），但仅在需要把上下文放在同一处时使用，且不混入 Quickstart/Tutorial。
- **ORION 采用**：概念/参考/步骤各司其职；How-to 保持最小必要步骤并链接外延；Reference 用一致的表/列表；标题是名词短语或任务短语。
- **ORION 的取舍**：GitHub 的「同页组合」适合单一长任务、上下文紧密到不能分开的情况；ORION 的能力中心组件被多处复用、同一功能块同时有多种目标与大量控件，混合页的维护和查找成本更高。因此本仓默认**拆页 + 导航链接**，只有在本模块只有一个不可分割目标时才考虑把 Explanation 压成 How-to 导语（仍不放 Reference 表）。这是与 GitHub 不同的显式选择，不是遗漏。

## 4. The Good Docs Project（开源文档模板）

- How-to 模板指南：<https://www.thegooddocsproject.dev/template/how-to>
- **观察**：
  - How-to 带用户按顺序完成一个具体任务；一篇只针对**一个逻辑目标**，避免只有某个小节与读者相关。
  - 建议先识别主要用例、现实场景、最稳妥路线（不要给用户多个等价选项让他自己选）、可能的错误场景与解决方式。
  - 结构：简介（问题与何时/为何要用）→ Before you begin（前置知识、工具、权限）→ Steps（动词开头、编号、可选子步骤、示例）→ 其他。
  - 明确「不要用 How-to 教概念」；建议 8–10 步以内，复杂任务拆成逻辑子任务；测试步骤，产品变更后重测。
- **ORION 采用**：一页一个逻辑目标、推荐单一路线、前置条件分类、步骤动词开头、控制步数、写前识别错误场景、不教概念、写完实测。
- **ORION 调整**：Good Docs 的「简介」可以解释「何时/为何用」，ORION 将其压缩为 1–2 句目标与结果，把「为什么/适用场景」放进 Explanation 并链接，避免 How-to 膨胀。

## 5. 综合成 ORION 的范式

| 来源 | 借什么 | 不借什么 / 如何改造 |
| --- | --- | --- |
| Diátaxis | 四型的两轴分工；How-to 目标导向；Reference 只描述；Explanation 讲权衡 | 不把四型当同一篇的小节 |
| Dify | 用用户语言解释功能与选型；风险就地提示；导航按工作流/能力；字段写清场景 | 不写「节点说明书」式混合大页 |
| GitHub Docs | 内容类型清晰、How-to 最小必要步骤并链接外延、Reference 用表、标题规范 | 不默认在长文里组合多型；用拆页+链接替代 |
| Good Docs Project | 一篇一个逻辑目标、单一路线、前置条件、步骤可测、8–10 步 | 不在 How-to 展开概念介绍 |

最终落成一句话：

> **用功能块盘点确保不遗漏控件，用四型分型确保每篇文章只做一件事；Explanation 让读者明白功能的作用与边界，Reference 让读者查清每个按钮/字段/状态的作用，How-to 只对真实用户目标写步骤，Tutorial 只在确需教学时出现。**
