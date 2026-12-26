# 现场之间 · Fieldwork

机器人产品方案工程师的工作底稿：把现场的约束，翻译成可交付的方案、可复用的产品和可验证的价值。

这是一个可本地打开、也可部署到 GitHub Pages 的静态知识库，包含：

- 付费价值公式（增收 + 降本 + 止损 − 管理成本）与面试口述版
- 合格 / 优秀 / 专家成长标尺，以及游戏交互转岗校准
- 4 档 AI 工作流用法、评分卡、红队 Prompt、本地/远端架构图
- 20 个已核验的 GitHub 自动化工作台（版本锁定、加权评分、中文机制流程图、环境四问、试跑指令）
- 正常 / 超时 / 人工退回三条路径的可交互演练与录屏
- 第一性原理七问、20 个指定思维模型核对 + 4 个补充模型、转型期 20 个陷阱
- 最后一页：5 套可执行验证方案（价值 / 有效性 / 必要性）
- 研究底稿、GitHub 核验记录、本地试跑报告、验证手册

## 直接看

- 本地打开：`index.html`（不需要服务器；交互与视频都在本地）
- 或起本地服务：`python3 -m http.server 8787` → `http://127.0.0.1:8787/`

## 目录

```
index.html                 单页网站
assets/css/style.css       视觉与响应式
assets/js/data.js          20 个项目的结构化数据（评分/证据/试跑）
assets/js/content.js       价值项、思维模型、20 个陷阱、5 套验证、分支脚本
assets/js/app.js           表格/筛选/模态框/分支演练/验证切换
assets/img/                官方界面截图（注明路径/版本/commit）与 favicon
assets/video/branch-demo.mp4  本站演练录屏（15.7s，564 KB）
sample/site-brief.md       统一样题（脱敏）
docs/deep-brief.md         深度研究底稿（专家四问 + 重写需求）
docs/github-research.md    20 个项目逐项核验与证据链接
docs/test-report.md        Archon / LangGraph / Dify 本地试跑报告
docs/validation.md         5 套验证方案执行手册
docs/iteration-log.md      5 轮去 AI 味与可视化优化记录
docs/design-notes.md       50 条设计规范/组件/动效核对
docs/trials/               Archon YAML、n8n 步骤
tests/                     试跑脚本、配置、运行产物与证据
runs/langgraph/            实际运行产物、日志、检查点（evidence）
```

## 核验到哪一步（别把“看过文档”当“跑通”）

| 项目 | 状态 | 证据 |
|---|---|---|
| Archon v0.19.0 | 实测通过（无模型 Provider 的 bash + wait 工作流） | 暂停 → 批准恢复后 `check` 节点被跳过（`prior_success`）；退回分支 `export` 被跳过且不创建终版；日志见 `tests/archon/evidence/` |
| LangGraph 1.3.3 | 实测通过（本地 `qwen2.5-coder:7b`） | normal / timeout / reject 全部检查为 true；产物见 `runs/langgraph/`，报告见 `docs/test-report.md` |
| Dify 1.21.0 | 实测受限 | 源码/文档已核对（含 Human Input 源码）；本机无可用 Docker daemon，服务未拉起 |
| Ollama 0.40.22 | 实测通过 | 本地运行 `qwen2.5-coder:7b`；基线 65.28s / 1277 tokens / 20.7 tok/s |
| 其余 17 个项目 | 源码或文档可见 / 官方演示可见 | 详见 `docs/github-research.md`；试跑指令已给出，但未在本机执行 |

**远端模型调用未验证**：本机没有配置任何远端模型 API 凭证；`timeout` 测试的回退目标是规则备份评审器，不是第二个远端模型。  
**“人工审批”由测试脚本模拟**，不是真人；审批耗时未计入。

## 一个重要的实测发现

本机 7B 模型适合受 schema 约束的“抽取”，但红队评审输出偏泛（把“找出处、找硬约束、找不可验收指标”复述成通用待办），明显弱于规则备份评审器。结论：不要把小模型评审当结论；评审要么用更强模型/远端，要么用规则 + 人。规则备份评审的 6 条发现保留在 `runs/langgraph/artifacts/timeout/review.v1.json`。

## 本地复现

```bash
# 1) LangGraph 三种路径（需 Ollama）
python3 -m venv tests/.venv
tests/.venv/bin/pip install -U langgraph langgraph-checkpoint-sqlite
ollama pull qwen2.5-coder:7b
tests/.venv/bin/python tests/langgraph/run_demo.py --mode timeout
tests/.venv/bin/python tests/langgraph/run_demo.py --mode reject

# 2) Archon（无 Provider；按 docs/trials/archon-patrol.yaml 建工作流）
# 3) Dify：见 docs/test-report.md 第 5 节（需要可用的 Docker）
```

## 部署到 GitHub Pages

```bash
git init
git add .
git commit -m "Build Fieldwork robotics solution engineer knowledge base"
gh repo create <owner>/<repo> --public --source=. --remote=origin --push
gh api -X POST repos/<owner>/<repo>/pages -f source[branch]=main -f source[path]=/
```

## 设计与参考

- 视觉：暖纸色 + 近黑 + 安全橙；宋体大标题配系统无衬线正文；1px 边线、8px 间距体系、克制动效。
- 参考原则：Apple HIG（层级、克制、直接操作）与 GitHub Primer（间距、组件状态、100–300ms 动效、焦点可见、减少动效）。
- 截图来自各项目公开仓库（LangGraph、n8n、OpenHands、Mastra、Vibe Kanban），版权归原项目所有，仅用于说明界面与机制；每张图的路径、版本在项目详情中标注。
- 安全与合规：本站是工作底稿，不构成安全认证或法律意见；机器人现场安全以现行标准（如 ISO 12100、ISO 10218-1/-2:2025 等）、当地法规与持证评估为准。

## 另一个站点

**知己 · KNOW YOURSELF**：性与生殖健康科普，中英双语。每篇都写明适合谁读、谁写的、谁审的、什么时候核对过，出处可以逐条查。

- 网站：<https://wulinjun007.github.io/know-yourself/>
- 源码：<https://github.com/wulinjun007/know-yourself>

内容尚未经过医学专家审核，页面上已如实标注。

## [摆摊指南](https://wulinjun007.github.io/stall-guide/)

第一次摆摊，怎么选址、备货、算利润？用 7 个工具准备试卖，查阅 14 篇实战手册、六大洲 18 座城市的市集案例和 25 个 GitHub 项目。

[访问网站](https://wulinjun007.github.io/stall-guide/) · [查看源码](https://github.com/wulinjun007/stall-guide)

## [风格诊断 · 个人形象系统](https://wulinjun007.github.io/style-diagnosis/)

把身体读成一套可执行的穿搭规则：色彩季型 × 骨相 × 骨架 × 脸型四维诊断，配 SVG 人台快速换装，颜色严格取自诊断色卡。单文件前端，零后端，含价值验证页。

[访问网站](https://wulinjun007.github.io/style-diagnosis/) · [查看源码](https://github.com/wulinjun007/style-diagnosis)

## [SIYANG SUO · HMI 作品集复刻](https://wulinjun007.github.io/siyang-suo-hmi/#project-4)

原作者为 [SIYANG SUO](https://siyangsuo.info/#project-4)。这份授权复刻展示收录五个奔驰座舱项目，可从第 04 屏体验线框车型、滚动切换和后排交互。

[进入第 04 屏](https://wulinjun007.github.io/siyang-suo-hmi/#project-4) · [查看源码](https://github.com/wulinjun007/siyang-suo-hmi)

## [System UI Kit · 独立游戏系统 UI 与交互规范](https://wulinjun007.github.io/sidebiz-14-indie-game-system-ui-kit/)

11 个独立游戏系统界面的自绘线框与交互规则：进入 / 返回、默认焦点、三平台差异和四类异常态；附键盘与手柄可操作的线框 Demo、文档生成器、20 个 GitHub 项目实测和 50 个开源设计参考。

[访问网站](https://wulinjun007.github.io/sidebiz-14-indie-game-system-ui-kit/) · [查看源码](https://github.com/wulinjun007/sidebiz-14-indie-game-system-ui-kit)

## 许可

本站原创文字与代码可自由用于个人学习与内部研究，请保留出处链接；转载/商用请联系。第三方项目名称、截图与链接归各自作者所有，遵循各自许可证（n8n 为 Sustainable Use License，Dify 为修改版 Apache 2.0，Mastra/Langfuse/LiteLLM 含企业目录，Open WebUI 含品牌条款，使用前请核对）。
