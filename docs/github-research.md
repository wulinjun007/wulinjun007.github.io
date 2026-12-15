# GitHub 自动化工作台核验记录

> 检索日期：2026-12-15　统一样题：机加车间夜间巡检与越界告警：方案评审包
> Stars、版本、许可证均为 2026-12-15 通过 GitHub REST API 与仓库 README/源码/文档核对的值；Stars 只作同分参考。

## 1. 检索与纳入

- **搜索范围**：GitHub 仓库搜索、仓库主题、README、源码与官方文档；优先业务任务可运行的项目，纯工具说明其承接哪一步。
- **主要查询词**：`robot site survey proposal workflow`；`multi-agent human approval workflow`；`local remote LLM router fallback`；`agent checkpoint resume timeout`；`workflow human-in-the-loop`；`机器人 方案 评审 工作流`；`多智能体 人工审批 恢复`
- **纳入范围**：2026-12-15 仍活跃、可自托管或本地运行、覆盖“任务分配/模型路由/人工审查/失败恢复”至少一段的开源项目；排除已归档（如 microsoft/autogen、Roo-Code、Flowise）与纯模型训练/纯机器人控制栈。
- **排除/降级**：已归档仓库不进入排名（例如 `microsoft/autogen` 于 2026-11-12 归档、`RooCodeInc/Roo-Code`、`FlowiseAI/Flowise`）；只做模型训练或机器人运动控制的仓库不在本题范围。
- **排名权重**：业务适配 40 + 本地与远程协同 30 + 运行追踪与恢复 20 + 维护与许可 10 = 100。
- **证据状态**：实测通过 / 实测受限 / 官方演示可见 / 源码或文档可见 / 待核验。截图与演示只证明界面或流程存在，不等于本机跑通。

## 2. 排名总表

| # | 项目 | 类别 | 业务 /40 | 协同 /30 | 追踪 /20 | 维护 /10 | 总分 | 证据 | 锁定版本 | Stars |
|---|---|---|---:|---:|---:|---:|---:|---|---|---:|
| 1 | [Archon](https://github.com/coleam00/Archon) | 编排与审批 | 38 | 25 | 19.5 | 9 | **91.5** | 实测通过 | `v0.19.0` | 24,117 |
| 2 | [LangGraph](https://github.com/langchain-ai/langgraph) | 编排与审批 | 35 | 27 | 20 | 9 | **91.0** | 实测通过 | `1.3.3` | 46,321 |
| 3 | [Dify](https://github.com/langgenius/dify) | 业务工作流 | 37 | 25 | 16 | 8 | **86.0** | 实测受限 | `1.21.0` | 163,062 |
| 4 | [n8n](https://github.com/n8n-io/n8n) | 业务工作流 | 35 | 25 | 16.5 | 8.5 | **85.0** | 官方演示可见 | `n8n@3.5.8` | 214,154 |
| 5 | [OpenHands](https://github.com/OpenHands/OpenHands) | 智能体客户端 | 31 | 26 | 17.5 | 9 | **83.5** | 官方演示可见 | `v1.54.0` | 95,548 |
| 6 | [Mastra](https://github.com/mastra-ai/mastra) | 编排与审批 | 32 | 25 | 18 | 8.5 | **83.5** | 官方演示可见 | `@mastra/core@1.89.0` | 30,187 |
| 7 | [CrewAI](https://github.com/crewAIInc/crewAI) | 多智能体 | 34 | 24 | 15.5 | 9 | **82.5** | 源码或文档可见 | `1.15.52` | 61,872 |
| 8 | [Microsoft Agent Framework](https://github.com/microsoft/agent-framework) | 多智能体 | 33 | 25 | 17 | 7 | **82.0** | 源码或文档可见 | `python-1.27.0` | 344 |
| 9 | [Google ADK](https://github.com/google/adk-python) | 多智能体 | 32 | 24 | 16.5 | 8.5 | **81.0** | 源码或文档可见 | `v2.16.1` | 22,661 |
| 10 | [PydanticAI](https://github.com/pydantic/pydantic-ai) | 编排与校验 | 31 | 24 | 17 | 9 | **81.0** | 源码或文档可见 | `v2.81.0` | 21,696 |
| 11 | [LiteLLM](https://github.com/BerriAI/litellm) | 模型网关 | 28 | 30 | 14 | 8.5 | **80.5** | 源码或文档可见 | `v1.113.4` | 65,113 |
| 12 | [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) | 多智能体 | 31 | 25 | 15.5 | 9 | **80.5** | 源码或文档可见 | `v0.27.0` | 31,244 |
| 13 | [Langfuse](https://github.com/langfuse/langfuse) | 追踪评估 | 31 | 22 | 19 | 8.5 | **80.5** | 源码或文档可见 | `v4.98.0` | 38,599 |
| 14 | [Vibe Kanban](https://github.com/BloopAI/vibe-kanban) | 多智能体任务台 | 30 | 24 | 17 | 8.5 | **79.5** | 官方演示可见 | `v0.1.48.1796459290` | 28,993 |
| 15 | [Open WebUI](https://github.com/open-webui/open-webui) | 本地客户端 | 30 | 28 | 12 | 7 | **77.0** | 官方演示可见 | `v0.14.0` | 161,072 |
| 16 | [LibreChat](https://github.com/LibreChat-AI/LibreChat) | 本地客户端 | 29 | 27 | 13 | 8 | **77.0** | 源码或文档可见 | `main（无 latest release）` | 48,213 |
| 17 | [Langflow](https://github.com/langflow-ai/langflow) | 业务工作流 | 31 | 24 | 13 | 8 | **76.0** | 源码或文档可见 | `v1.14.0` | 157,279 |
| 18 | [Temporal](https://github.com/temporalio/temporal) | 持久化执行 | 25 | 22 | 20 | 9 | **76.0** | 源码或文档可见 | `v1.32.3` | 25,068 |
| 19 | [Promptfoo](https://github.com/promptfoo/promptfoo) | 追踪评估 | 28 | 24 | 14 | 9 | **75.0** | 源码或文档可见 | `0.128.0` | 28,392 |
| 20 | [Ollama](https://github.com/ollama/ollama) | 本地推理 | 24 | 29 | 8 | 9.5 | **70.5** | 实测通过 | `v0.40.22` | 190,235 |

### 前三名试跑结论

- **#1 Archon（实测通过，范围受限）**：v0.19.0 本机跑通无 Provider 的 `bash + wait` 工作流。批准路径显示已完成 `check` 节点 `Skipped (prior_success)`；干净退回路径 `export` 被跳过、`final/` 未创建、v1 哈希不变。含 AI Agent 的工作流与 Web 控制台未测。
- **#2 LangGraph（实测通过，机制）**：1.3.3 + Ollama `qwen2.5-coder:7b` 跑通 normal/timeout/reject。退回后 v1 哈希不变、extract/review 只执行 1 次、v2 单独审批导出；超时真实触发两次并回退规则备份；重复导出命中幂等键。**质量限制**：7B 模型红队评审偏泛，不能独立承担评审。
- **#3 Dify（实测受限）**：1.21.0 源码/文档已核对（含 Human Input 节点）；本机无可用 Docker daemon（Colima 缺模板、Docker Desktop 未安装），服务未拉起。

## 3. 逐项核验

### #1 Archon

- **GitHub**：https://github.com/coleam00/Archon（核验：`v0.19.0`，commit `d224328b4f8e`，最近推送 2026-12-14，★ 24,117，许可：MIT）
- **能承接哪一步**：流程编排 · 人工审批 · 运行审计
- **核心机制**：YAML 工作流把步骤固定成图：Agent 判断、脚本计算、`wait` 节点暂停等人。运行状态、事件日志、对话记录和单次成本写进自己的 SQLite 或 Postgres；CLI 与 Web 控制台共享同一份运行记录。
- **可借用**：把“什么情况必须停下来问人”写进流程，不靠聊天里提醒。审批项固定写清四件事：发生了什么、为什么需要你、建议怎么选、有哪些选项；回答写回运行记录，下一次接着跑。
- **环境四问**：客户端：本地 CLI；`archon serve` 提供本地 Web 控制台；推理：由 Provider 决定：Claude Code、Codex 或 Pi 的运行时（默认走各自账号的远端模型）；交接：Provider 切换 + 工作流节点/子流程串行交接；没有内置任务路由器；产物：本地 SQLite（可换 Postgres）+ git worktree；事件日志、对话记录、成本都在库里
- **模型选择方式**：手动切换 / 多智能体协作。Provider 在配置时选；节点/子流程负责分工。按任务自动挑模型需要自己写路由或借助外部网关。
- **证据状态**：**实测通过** — 本机 v0.19.0 跑通无模型 Provider 的 bash + wait 工作流：暂停后 approve，已完成 check 节点被跳过（prior_success）；reject 分支 export 被跳过、未生成终版，v1 哈希不变。含 Agent 的完整工作流未测。
  - [GitHub · v0.19.0](https://github.com/coleam00/Archon/tree/v0.19.0)
  - [审批节点指南](https://archon.diy/guides/approval-nodes/)
  - [attention schema 源码](https://github.com/coleam00/Archon/blob/d224328b4f8ea0892d79bf07f4648a6b04f45386/packages/workflows/src/schemas/run-attention.ts)
- **中文流程图（机制示意）**：输入：现场资料 + 评审规则（brief / 图纸 / 清单；本地） → 脚本：证据与字段校验（必填项、出处、数值单位；本地） → Agent：抽取与方案判断（按 YAML 节点提示执行；本地/远端） → 人工：wait · 审批门（通过 / 退回补证；本地） → 产物：归档或补齐后重跑（事件日志 + 版本化产物；本地）
- **试跑指令**：

```bash
# 在本仓库根目录执行
curl -fsSL https://archon.diy/install | bash
mkdir -p tests/archon/run && cd tests/archon/run && git init
mkdir -p .archon/workflows sample runs/archon
cp ../../../sample/site-brief.md sample/
cp ../../../docs/trials/archon-patrol.yaml .archon/workflows/patrol-review.yaml
archon workflow run patrol-review "评审机加车间夜间巡检方案包" --no-worktree
```
  - 输入：`sample/site-brief.md` 脱敏样本 + 自定义 YAML（含校验脚本、wait 审批、退回分支）
  - 动作：跑完抽取 → 等待人工 → 分别用 approve / reject 恢复
  - 通过条件：两次恢复后事件日志完整；reject 不生成终版；artifact 目录保留 v1；重复审批不产生第二份终版
- **边界**：主场景是软件工程；机器人方案评审需要自己写 YAML。默认 Provider 是 Claude Code/Codex/Pi，本地模型要改 Provider 的自定义端点。

### #2 LangGraph

- **GitHub**：https://github.com/langchain-ai/langgraph（核验：`1.3.3`，commit `3b44c564de6a`，最近推送 2026-12-14，★ 46,321，许可：MIT）
- **能承接哪一步**：状态机 · checkpoint · 人工中断 · 时间旅行
- **核心机制**：StateGraph 定义节点和条件边；checkpointer 按 `thread_id` 持久化每一步状态；`interrupt()` 把人工决定变成可恢复的返回值；支持重试策略、子图和回到历史 checkpoint 重跑。
- **可借用**：一个项目一个 `thread_id`；每个节点后都落 checkpoint；人工退回是 `interrupt` 返回的决定，不是把整个流程从头跑；超时只重试当前节点而不是整条链。
- **环境四问**：客户端：任何 Python / JS 进程；LangGraph Studio 是本地调试界面；推理：由节点里的模型客户端决定：可接 Ollama 本地模型，也可接远端 API；交接：子图、条件边或 supervisor 模式；模型与交接都由你显式写出来；产物：checkpointer 数据库（内存 / SQLite / Postgres）+ 你自己的产物目录；LangSmith 可选
- **模型选择方式**：手动切换 / 按任务路由 / 多智能体协作。路由节点和每个节点用哪个模型都由代码决定；同一张图可以“本地模型抽取 + 远端模型评审”。没有开箱即用的自动路由。
- **证据状态**：**实测通过** — 本机 1.3.3 + Ollama qwen2.5-coder:7b 跑通抽取 → 评审 → 人工中断 → 退回补证 → v2 审批；验证超时重试/回退、已完成节点不重跑、重复导出拦截。发现：7B 模型评审偏泛，红队评审需更强模型或规则备份。详见 docs/test-report.md。
  - [GitHub · 1.3.3](https://github.com/langchain-ai/langgraph/tree/1.3.3)
  - [Interrupts 文档](https://docs.langchain.com/oss/python/langgraph/interrupts)
  - [time-travel 测试源码](https://github.com/langchain-ai/langgraph/blob/3b44c564de6a858f6996d90ee6ad1ea1097d25cd/libs/langgraph/tests/test_time_travel.py)
- **中文流程图（机制示意）**：输入：脱敏现场资料（thread_id = 项目号；本地） → 节点：约束抽取（本地 7B + 结构校验；本地） → 节点：红队评审（找无依据结论与漏项；远端） → 中断：interrupt() 等人（approve / reject + 理由；本地） → 产物：版本化 JSON + Markdown（checkpoint 可回溯；本地）
- **官方界面截图**：`assets/img/langgraph-studio.jpg` — LangGraph Studio 界面：左侧是 callModel 状态图，右侧是 Thread 输入和输出面板（仓库自带示例截图 `libs/cli/js-examples/static/studio.png`，v1.3.3（3b44c56）。）
- **试跑指令**：

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -U langgraph langgraph-checkpoint-sqlite
python tests/langgraph/run_demo.py --mode normal
```
  - 输入：`sample/site-brief.md`；本地 Ollama `qwen2.5-coder:7b`（OpenAI 兼容端点）
  - 动作：依次跑 normal / reject / timeout 三种模式，并重放同一审批
  - 通过条件：三种模式都生成 `runs/langgraph/*.json`；reject 后保留 v1 并回退到补证节点；timeout 只重试当前节点；重复审批不生成第二份终版
- **边界**：它是库，不是成品工作台；界面、权限、存储、重试策略都要自己写。

### #3 Dify

- **GitHub**：https://github.com/langgenius/dify（核验：`1.21.0`，commit `e3f7da09e621`，最近推送 2026-12-14，★ 163,062，许可：修改版 Apache 2.0（多租户限制））
- **能承接哪一步**：业务工作流 · 知识库 · Human Input · 多模型
- **核心机制**：可视化 Workflow / Chatflow；RAG 知识库；模型供应商管理（专有模型与 OpenAI 兼容自托管模型）；Human Input 节点暂停运行，提交表单后继续；Agent 节点与运行日志。
- **可借用**：把“等客户补资料”“等方案负责人签字”做成 Human Input 节点，表单字段就是必须补齐的证据；历史方案放知识库，不塞进系统提示词；每个方案应用独立版本。
- **环境四问**：客户端：浏览器访问自托管 Web 前端（Docker Compose）；也可用官方云；推理：在工作流节点配置模型供应商：远端 API 或内网 OpenAI 兼容服务；交接：节点连线、Agent 节点、会话变量；多智能体需要显式编排；产物：Postgres、Redis、对象存储卷；运行日志与标注保存在应用库
- **模型选择方式**：手动切换 / 多智能体协作。每个 LLM/Agent 节点单独选模型；自动路由要另加条件分支。
- **证据状态**：**实测受限** — 源码/文档已核对（含 Human Input 节点源码）；本机无可用 Docker daemon（Colima 缺模板、Docker Desktop 未安装），完整服务未拉起；compose 复现步骤已给出。
  - [GitHub · 1.21.0](https://github.com/langgenius/dify/tree/1.21.0)
  - [Human Input 表单源码](https://github.com/langgenius/dify/blob/e3f7da09e621a7a526a4adecba8cc9a2124b783d/api/core/workflow/human_input_forms.py)
  - [暂停原因源码](https://github.com/langgenius/dify/blob/e3f7da09e621a7a526a4adecba8cc9a2124b783d/api/core/workflow/nodes/human_input/pause_reason.py)
- **中文流程图（机制示意）**：输入：上传资料 / 表单（PDF、表格、现场记录；本地） → 检索：知识库召回（历史方案 + 风险库；本地） → 节点：方案生成（LLM / Agent 节点；本地/远端） → 人工：Human Input（暂停，等补充/签字；本地） → 产物：运行结果与日志（继续 / 退回重写；本地）
- **试跑指令**：

```bash
git clone --depth 1 --branch 1.21.0 https://github.com/langgenius/dify.git
cd dify/docker && cp .env.example .env
docker compose up -d
docker compose ps
```
  - 输入：在本地控制台导入 `sample/site-brief.md` 作为知识库文档
  - 动作：搭 5 节点工作流：资料检索 → 方案生成 → Human Input → 通过导出 / 退回重写
  - 通过条件：`docker compose ps` 健康；运行到 Human Input 时状态为等待；提交后继续；日志可见节点耗时和输出
- **边界**：多租户商用受附加条款限制；自托管要维护 Postgres/Redis/向量库/对象存储，资源开销不低。

### #4 n8n

- **GitHub**：https://github.com/n8n-io/n8n（核验：`n8n@3.5.8`，commit `b8ff973a8752`，最近推送 2026-12-14，★ 214,154，许可：Sustainable Use License（fair-code））
- **能承接哪一步**：节点编排 · Wait 审批 · 执行历史 · 集成
- **核心机制**：可视化节点加代码；AI Agent 节点；Wait / Form 节点通过 webhook 恢复执行；Executions 保存每次运行并可重试；内置 1500+ 集成，可自托管。
- **可借用**：Wait 节点的 Form 就是人工审批门；退回走另一条分支而不是删掉执行；每次执行有独立 execution id，可以对照日志查哪一步改了产物。
- **环境四问**：客户端：自托管 Web 编辑器（Node / Docker）或 n8n Cloud；推理：在 AI 节点绑定模型凭证：远端 API 或内网 OpenAI 兼容端点；交接：AI Agent 工具调用、子工作流；多智能体要显式编排；产物：执行数据在 n8n 数据库；文件产物写入外部存储节点（S3 / Drive / 数据库）
- **模型选择方式**：手动切换 / 按任务路由 / 多智能体协作。不同节点可绑不同凭证；用 Switch 节点按字段路由；Agent 节点可调用子工作流。
- **证据状态**：**官方演示可见** — 已核对 README、官方界面截图和 Wait/Form 源码；未在本机起服务。
  - [GitHub · n8n@3.5.8](https://github.com/n8n-io/n8n/tree/n8n@3.5.8)
  - [许可证说明](https://github.com/n8n-io/n8n/blob/b8ff973a875211ae94221516877afbe91aff97e3/LICENSE.md)
  - [Wait 表单源码](https://github.com/n8n-io/n8n/blob/b8ff973a875211ae94221516877afbe91aff97e3/packages/cli/src/webhooks/waiting-forms.ts)
- **中文流程图（机制示意）**：触发：表单 / 消息 / Webhook（客户资料进入；本地/远端） → 脚本：脱敏与字段整理（Code 节点；本地） → Agent：生成方案草稿（LLM 节点 + 工具；本地/远端） → 人工：Wait · 审批表单（通过 / 退回原因；本地/远端） → 产物：归档 + 通知（外部存储 / 消息；本地/远端）
- **官方界面截图**：`assets/img/n8n-workflow.jpg` — n8n 工作流编辑器：Gmail 触发、AI 抽取、草稿生成与 Slack 通知节点相连（仓库 README 截图 `assets/n8n-screenshot-readme.png`，v3.5.8（b8ff973）。）
- **试跑指令**：

```bash
npx n8n@3.5.8 start
# 打开 http://localhost:5678，按 docs/trials/n8n-patrol.md 建 5 个节点
```
  - 输入：Webhook 表单提交 `sample/site-brief.md` 的文本与附件
  - 动作：跑通“生成 → Wait → 通过/退回”两条分支
  - 通过条件：Executions 里两条运行都有完整节点输入输出；退回分支不写终版；重试同一 execution 不重复发通知
- **边界**：Sustainable Use License 不是 OSI 开源许可证：允许内部业务使用，转售/多租户有限制。

### #5 OpenHands

- **GitHub**：https://github.com/OpenHands/OpenHands（核验：`v1.54.0`，commit `c54414159185`，最近推送 2026-12-14，★ 95,548，许可：MIT）
- **能承接哪一步**：智能体选择 · 本地/远程后端 · 沙盒 · 审查
- **核心机制**：Agent Canvas 本地控制台：在同一对话里选 OpenHands、Claude Code、Codex、Gemini、OpenCode 等 Agent；后端可切本地、Docker、VM 或云端；支持自动化、集成与沙盒。
- **可借用**：把“在哪跑”和“在哪审”分开：控制台只做调度、对话和审查，产物落在独立 workspace；换 Agent 或后端不丢原 workspace。
- **环境四问**：客户端：本地桌面/Web 控制台（默认 `http://localhost:8000`）；推理：由所选 Agent 后端决定：云端账号、远程 VM 或自托管模型；交接：手动切换 Agent 与后端；多 Agent 通过 ACP 接入，不是自动任务分配；产物：沙盒/工作区文件系统 + 对话记录；git 变更可审查
- **模型选择方式**：手动切换 / 多智能体协作。每个对话手动选 Agent 和后端；任务在多 Agent 间的分配由人或自动化脚本决定。
- **证据状态**：**官方演示可见** — 已核对 README、后端文档与仓库内 Agent 选择界面截图；未在本机启动完整服务。
  - [GitHub · v1.54.0](https://github.com/OpenHands/OpenHands/tree/v1.54.0)
  - [后端切换文档](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)
  - [截图原文件](https://github.com/OpenHands/OpenHands/blob/c54414159185a00b32d5e1b108ddb3c4cc21fc8c/.github/pr-assets/pr-16975-agent-canvas-loopback.png)
- **中文流程图（机制示意）**：选择：Agent + 后端（OpenHands / Claude Code / Codex…；本地/远端） → 执行：隔离沙盒 / 工作区（命令、文件、补丁；本地/远端） → 产物：diff 与运行记录（文件留在 workspace；本地/远端） → 人工：审查 / 接受或丢弃（不把未审变更写回主线；本地） → 归档：保留或合并（对话挂到交付物；本地）
- **官方界面截图**：`assets/img/openhands-agents.jpg` — OpenHands 选择 Agent 界面：OpenHands、Claude Code、Codex、Gemini CLI 四个选项（仓库截图 `.github/pr-assets/pr-16975-agent-canvas-loopback.png`，v1.54.0（c544141）。）
- **试跑指令**：

```bash
npm install -g @openhands/agent-canvas
agent-canvas
# 打开 http://localhost:8000；或按 README 用 Docker Sandbox
```
  - 输入：一个只含 `sample/site-brief.md` 的空仓库
  - 动作：用同一个任务分别交给两个 Agent（或本地/远程后端），比较产物与日志
  - 通过条件：切换后原 workspace 仍可访问；两次运行各自留下完整对话与 diff；人工审查前不改主线
- **边界**：强项是编码/工程自动化，不是非标方案评审；多 Agent 是并列入口，不是自动路由与交接。

### #6 Mastra

- **GitHub**：https://github.com/mastra-ai/mastra（核验：`@mastra/core@1.89.0`，commit `ff6617605a69`，最近推送 2026-12-14，★ 30,187，许可：Apache-2.0（ee/ 目录除外））
- **能承接哪一步**：工作流 · suspend/resume · 快照 · 评测
- **核心机制**：图工作流；Agent 或步骤可以 `suspend` 等输入，状态用 snapshot 存起来，`resume` 从断点继续；内置 evals、scorers、可观测性；Mastra Studio 本地调试。
- **可借用**：审批不要写成 while 循环轮询；直接 suspend，把“缺什么、等谁、恢复后从哪一步继续”写进 snapshot；每个方案跑 scorer，分数和失败原因留在 Studio 里。
- **环境四问**：客户端：Node/TypeScript 应用；Mastra Studio 本地 `http://localhost:4111`；推理：模型供应商配置，可接 OpenAI 兼容的本地或远端端点；交接：Agent 网络、工作流步骤、子工作流；产物：存储适配器（LibSQL / Postgres 等）保存 workflow snapshot；Studio 查看运行
- **模型选择方式**：手动切换 / 多智能体协作。每个 agent/步骤单独配模型；自动路由需写条件分支。
- **证据状态**：**官方演示可见** — 已核对 README、suspend/resume 文档、workflow-snapshot 源码；未在本机搭 Node 工程。
  - [GitHub · 主分支（2026-12-15）](https://github.com/mastra-ai/mastra/tree/ff6617605a69816287e399c09a1c5595f7aa7ca9)
  - [Suspend & resume 文档](https://github.com/mastra-ai/mastra/blob/ff6617605a69816287e399c09a1c5595f7aa7ca9/docs/src/content/en/docs/workflows/suspend-and-resume.mdx)
  - [workflow snapshot 源码](https://github.com/mastra-ai/mastra/blob/ff6617605a69816287e399c09a1c5595f7aa7ca9/packages/core/src/storage/workflow-snapshot.ts)
- **中文流程图（机制示意）**：输入：现场资料（结构化入口；本地） → 步骤：Agent 抽取（输出 constraints / risks；本地/远端） → 暂停：suspend 等审批（snapshot 落库；本地） → 恢复：resume + 评审（从断点继续，不重跑前序；本地/远端） → 产物：方案包 + 快照（可回看、可重试；本地）
- **官方界面截图**：`assets/img/mastra-studio.jpg` — Mastra Studio 深色界面：中心研究主题向四周展开知识节点（仓库文档截图 `docs/static/img/knowledge/studio-graph-focus.png`，@mastra/core 1.89.0；这是知识图谱视图，不是工作流画布。）
- **试跑指令**：

```bash
npm create mastra@latest patrol-workbench
cd patrol-workbench && npm install
npm run dev
# 打开 http://localhost:4111，新建 workflow
```
  - 输入：`sample/site-brief.md`；本地/远端模型二选一配置
  - 动作：跑到审批步骤触发 suspend；分别用 approve、reject 两条 resume 路径恢复
  - 通过条件：Studio 里 suspend 状态带 snapshot；resume 后不重复执行前序步骤；reject 保留 v1 并进入补证分支
- **边界**：TypeScript 生态；主分支快照版本与 npm 包版本号可能不同步，复现时以 tag 为准。

### #7 CrewAI

- **GitHub**：https://github.com/crewAIInc/crewAI（核验：`1.15.52`，commit `f80a0fc2ef27`，最近推送 2026-12-14，★ 61,872，许可：MIT）
- **能承接哪一步**：多 Agent 角色 · 任务护栏 · Flow · 记忆
- **核心机制**：Agents / Tasks / Crews；顺序或层级 manager 委派；Flows 事件驱动、带状态和分支；支持 human input、guardrails、记忆、checkpointing 与结构化输出。
- **可借用**：把抽取、写方案、红队评审拆成三个角色；每个 Task 固定输出 schema 和 guardrail；用 Flow 包住 Crew，审批和退回由 Flow 管，不让 Crew 自己决定。
- **环境四问**：客户端：Python 进程 / CLI；商业 AMP 控制台可选；推理：通过 LiteLLM 接远端或本地模型（Ollama 等）；交接：Crew 的 manager 委派、任务依赖、Flow 事件；产物：本地文件 + memory 存储；checkpointing 需配置；trace 可接 AMP 或第三方
- **模型选择方式**：手动切换 / 多智能体协作。按 Agent 配不同 LLM；manager 负责委派；无内置按任务类型路由。
- **证据状态**：**源码或文档可见** — 已核对 README 中 Flows / human input / checkpointing 说明与官方文档链接；未实跑。
  - [GitHub · 1.15.52](https://github.com/crewAIInc/crewAI/tree/1.15.52)
  - [Human input 文档](https://docs.crewai.com/en/learn/human-input-on-execution)
  - [README（Flows / checkpoint）](https://github.com/crewAIInc/crewAI/tree/1.15.52#flows)
- **中文流程图（机制示意）**：输入：现场资料包（brief + 清单；本地） → Crew A：约束抽取（结构化 Task 输出；本地/远端） → Crew B：方案 + 风险（方案工程师角色；本地/远端） → Crew C：红队评审（guardrail 拦截绝对化承诺；本地/远端） → 人工：Flow 审批 → 归档（approve / reject；本地）
- **试跑指令**：

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install crewai
crewai create crew patrol_review
cd patrol_review && crewai install && crewai run
```
  - 输入：`sample/site-brief.md`；通过环境变量把 LLM 指向本地 Ollama 或远端
  - 动作：抽取 Crew → 方案 Crew → 评审 Crew；中间插 human input
  - 通过条件：三个 Task 都产出合法 JSON；评审 Crew 至少指出 1 条无依据结论；拒绝后保留原稿
- **边界**：多 Agent 自由发挥容易发散；必须用 Flow 固定步骤和结构化输出，否则成本和结果都不稳定。

### #8 Microsoft Agent Framework

- **GitHub**：https://github.com/microsoft/agent-framework（核验：`python-1.27.0`，commit `1d7f293a888a`，最近推送 2026-12-14，★ 344，许可：MIT）
- **能承接哪一步**：handoff 图 · checkpoint · HITL · 可观测
- **核心机制**：Python / .NET / Go；图工作流支持顺序、并发、handoff、群组协作；checkpointing、流式输出、human-in-the-loop；内置 OpenTelemetry；DevUI 调试。
- **可借用**：交接要画成图，不要靠提示词说“请找评审 agent”；每个 handoff 节点检查输入 schema；用 OTel 追踪跨 agent 的一次运行。
- **环境四问**：客户端：Python / .NET 应用；DevUI 本地调试；推理：通过框架连接器接各家模型（以官方 connector 为准）；交接：显式 handoff / 群组协作 / 子工作流；产物：checkpoint 存储由应用配置；运行 trace 走 OTel
- **模型选择方式**：手动切换 / 多智能体协作。agent 可单独指定模型；handoff 由工作流图定义；无任务自动路由。
- **证据状态**：**源码或文档可见** — 已核对 README（checkpoint / HITL / OTel / DevUI）。注意：旧仓库 microsoft/autogen 已于 2026-11-12 归档，本仓库是继任项目，星数低是因为新迁入。
  - [GitHub · python-1.27.0](https://github.com/microsoft/agent-framework/tree/python-1.27.0)
  - [工作流示例](https://github.com/microsoft/agent-framework/tree/python-1.27.0/python/samples/03-workflows)
  - [旧 AutoGen 归档状态](https://github.com/microsoft/autogen)
- **中文流程图（机制示意）**：输入：任务与材料（Workflow 起点；本地） → handoff：triage → 抽取 Agent（显式边与 schema；本地/远端） → 并行：方案 / 风险双评审（fan-out / fan-in；本地/远端） → 人工：checkpoint 后批准（暂停等人；本地） → 产物：输出 + OTel trace（跨 agent 可追踪；本地）
- **试跑指令**：

```bash
git clone --depth 1 --branch python-1.27.0 https://github.com/microsoft/agent-framework.git
cd agent-framework/python && pip install -e .
python samples/03-workflows/checkpoint/checkpoint_with_human_in_the_loop.py
```
  - 输入：`sample/site-brief.md` 作为 workflow 输入
  - 动作：按样本改一个 handoff + 人工审批的图工作流
  - 通过条件：DevUI 能看到每个 agent 输入输出；checkpoint 在审批前落盘；批准后不重跑前序
- **边界**：项目新迁入，生态与示例还在补齐；生产使用要锁版本。

### #9 Google ADK

- **GitHub**：https://github.com/google/adk-python（核验：`v2.16.1`，commit `448bbf9ecd82`，最近推送 2026-12-14，★ 22,661，许可：Apache-2.0）
- **能承接哪一步**：图工作流 · Task API · 重试 · 人工介入
- **核心机制**：Workflow 运行时支持 fan-out/fan-in、循环、重试、状态管理、动态节点、human-in-the-loop 和嵌套工作流；Task API 管 agent-to-agent 多轮委派；带本地开发 UI 与评测能力。
- **可借用**：Task API 的“任务、输入、输出 schema、谁负责”四件事显式定义；重试策略放工作流层，不写进提示词；每个子任务有独立状态。
- **环境四问**：客户端：本地 Python / `adk web` 开发 UI；推理：模型连接器（Gemini / Vertex，或经兼容层接其他模型）；交接：Task API、子 agent、顺序/并行 workflow；产物：session state + artifact service；由 runner 配置存储
- **模型选择方式**：手动切换 / 多智能体协作。按 agent 配模型；Task API 显式委派；自动按任务选模型需自己实现。
- **证据状态**：**源码或文档可见** — 已核对 README 中 Workflow / Task API / human-in-the-loop 说明；未实跑。
  - [GitHub · v2.16.1](https://github.com/google/adk-python/tree/v2.16.1)
  - [README（Workflow / Task API）](https://github.com/google/adk-python/tree/v2.16.1#readme)
  - [官方文档](https://google.github.io/adk-docs/)
- **中文流程图（机制示意）**：输入：材料包（Workflow 入口；本地） → Task：检索/抽取任务（Task API 结构化委派；本地/远端） → 分支：方案与风险并行（fan-out / fan-in；本地/远端） → 人工：HITL 确认（工作流暂停；本地） → 产物：评审包（session artifacts；本地）
- **试跑指令**：

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install google-adk
adk create patrol_agent
adk web
```
  - 输入：在生成的 agent 中替换指令与 `sample/site-brief.md`
  - 动作：加一个 Task 委派给评审 agent，并开启 workflow retry
  - 通过条件：开发 UI 显示委派链路；人为让评审 agent 失败一次后自动重试；审批前状态保留
- **边界**：示例和文档偏 Gemini/Google Cloud；接本地模型需要额外适配。

### #10 PydanticAI

- **GitHub**：https://github.com/pydantic/pydantic-ai（核验：`v2.81.0`，commit `1da26151f95e`，最近推送 2026-12-14，★ 21,696，许可：MIT）
- **能承接哪一步**：类型化输出 · 校验 · 评测 · 持久化适配
- **核心机制**：类型化 agent loop；Pydantic 校验结构化输出；工具调用；评测；可接 Temporal / DBOS 等持久化执行适配器；模型供应商可切换。
- **可借用**：先写《方案评审包》schema：constraints、demand_type、risks、acceptance、open_questions；输出缺字段或类型不对就校验失败重试，不让残缺 JSON 流到下游；评测同时看内容和工具轨迹。
- **环境四问**：客户端：Python 应用；推理：模型字符串切换供应商（本地 OpenAI 兼容/远端）；交接：子 agent / 委派工具；由应用编排；产物：应用数据库；持久化运行时用 Temporal / DBOS 存状态
- **模型选择方式**：手动切换 / 多智能体协作。每个 agent 指定模型；路由靠自己写条件；无内置网关。
- **证据状态**：**源码或文档可见** — 已核对 README 中结构化输出、评测、Temporal durable execution 示例；未实跑。
  - [GitHub · v2.81.0](https://github.com/pydantic/pydantic-ai/tree/v2.81.0)
  - [Temporal 持久化文档](https://pydantic.dev/docs/ai/capabilities/durable_execution/temporal/)
  - [README（评测 / 工作区）](https://github.com/pydantic/pydantic-ai/tree/v2.81.0#readme)
- **中文流程图（机制示意）**：输入：现场资料（文本 / JSON；本地） → Agent：按 schema 抽取（Pydantic 模型；本地/远端） → 校验：失败 → 重试（缺字段/类型错拒绝；本地） → 评审：子 agent 复核（风险与验收可测性；本地/远端） → 产物：通过校验的 JSON + MD（可进数据库；本地）
- **试跑指令**：

```bash
git clone --depth 1 --branch v2.81.0 https://github.com/pydantic/pydantic-ai.git
cd pydantic-ai && pip install -e .
python examples/pydantic_ai_examples/stream_markdown.py
```
  - 输入：`sample/site-brief.md` 作为提示材料（替换官方示例中的输入）
  - 动作：在官方示例中换成样本文本；再加一个 Pydantic 输出模型，让模型先输出缺字段 JSON 触发校验重试
  - 通过条件：缺字段输出被校验拒绝并记录重试次数；最终 JSON 通过 schema；不完整结果不落终版
- **边界**：只管 agent 层，不管界面、权限和长流程调度；持久化要另接 Temporal/DBOS。

### #11 LiteLLM

- **GitHub**：https://github.com/BerriAI/litellm（核验：`v1.113.4`，commit `2ac81c286ca6`，最近推送 2026-12-14，★ 65,113，许可：MIT（企业目录单独授权））
- **能承接哪一步**：模型别名 · 回退 · 超时 · 成本
- **核心机制**：OpenAI 兼容代理；Router 支持 fallback、retry、timeout、负载均衡；虚拟 key、预算、花费追踪；接 100+ 供应商（含 Ollama）；可用 Postgres 存配置与日志。
- **可借用**：Agent 只认逻辑别名（`extract-local`、`review-remote`、`judge-remote`），不写死模型名；超时先重试再 fallback，每次路由记下模型、耗时、花费和项目 tag。
- **环境四问**：客户端：本地代理进程（Docker / pip / UI）；推理：转发到本地 Ollama 或远端模型 API；交接：不负责 agent 交接；只做模型请求路由；产物：可选 Postgres 保存 key/花费/日志；请求日志可转 Langfuse 等
- **模型选择方式**：按任务路由 / 手动切换。逻辑别名 + fallback 链实现按任务路由；也支持在调用时显式指定模型。
- **证据状态**：**源码或文档可见** — 已核对 README 与 Router 文档；未配置真实远端凭证，路由逻辑只做协议级检查。
  - [GitHub · v1.113.4](https://github.com/BerriAI/litellm/tree/v1.113.4)
  - [Router 文档](https://docs.litellm.ai/docs/routing)
  - [许可证文件](https://github.com/BerriAI/litellm/blob/2ac81c286ca6a8ef986edaa5c884654ad22a8ace/LICENSE)
- **中文流程图（机制示意）**：调用：Agent 请求别名（review-remote；本地） → 路由：Router 选主模型（按别名/权重；本地） → 执行：本地或远端模型（超时/错误触发回退；本地/远端） → 记账：耗时 / token / 成本（按项目 tag；本地） → 返回：统一响应格式（调用方无感；本地）
- **试跑指令**：

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install 'litellm[proxy]'
litellm --config tests/litellm/config.yaml --port 4000
```
  - 输入：`tests/litellm/config.yaml`：`extract-local` 指向 Ollama，`review-remote` 指向你的远端凭证
  - 动作：请求 `extract-local`；人为把主模型超时阈值调到 1ms，观察 fallback 与日志
  - 通过条件：`/v1/chat/completions` 返回 200；响应头/日志记录实际模型与耗时；回退不重复计费
- **边界**：只解决模型路由，不解决任务分配、人工审批和产物版本；企业功能另授权。

### #12 OpenAI Agents SDK

- **GitHub**：https://github.com/openai/openai-agents-python（核验：`v0.27.0`，commit `ec20b18556f6`，最近推送 2026-12-14，★ 31,244，许可：MIT）
- **能承接哪一步**：handoff · guardrail · session · tracing
- **核心机制**：Agent + 工具 + guardrails + handoffs；session 保存会话；human-in-the-loop；内置 tracing；支持 Responses/Chat Completions 与 100+ 模型；sandbox agent 可带容器工作区。
- **可借用**：triage agent 只做分类和 handoff；方案 agent 与评审 agent 各自有 guardrail（例如拦截“100% 替代人工”这类无依据承诺）；一次运行一条 trace。
- **环境四问**：客户端：Python / TypeScript 应用；推理：默认 OpenAI；也可通过 Chat Completions 接兼容供应商（含 LiteLLM/Ollama）；交接：handoffs 原语 / agents-as-tools；产物：session 存储 + 应用自己的产物目录；trace 默认上报 OpenAI，可自定义 processor
- **模型选择方式**：手动切换 / 多智能体协作。每个 Agent 可指定不同模型；handoff 由模型决定目标，或通过工具显式调用；无独立路由层。
- **证据状态**：**源码或文档可见** — 已核对 README 中 handoffs、guardrails、sessions、tracing、HITL 说明；未实跑。
  - [GitHub · v0.27.0](https://github.com/openai/openai-agents-python/tree/v0.27.0)
  - [Human-in-the-loop 文档](https://openai.github.io/openai-agents-python/human_in_the_loop/)
  - [Handoffs 文档](https://openai.github.io/openai-agents-python/handoffs/)
- **中文流程图（机制示意）**：输入：材料包（一次 run；本地） → Triage：分类并 handoff（抽取 / 评审分流；本地/远端） → Guardrail：检查绝对化承诺（输入/输出护栏；本地/远端） → 人工：审批工具调用（human-in-the-loop；本地） → 产物：trace + 输出（可回放一次运行；本地/远端）
- **试跑指令**：

```bash
git clone --depth 1 --branch v0.27.0 https://github.com/openai/openai-agents-python.git
cd openai-agents-python && pip install -e .
python examples/basic/hello_world.py
```
  - 输入：`sample/site-brief.md`；模型指向本地兼容端点或远端
  - 动作：Triage → handoff 到抽取/评审 agent；加一个输出 guardrail
  - 通过条件：trace 显示完整 handoff 链；含“100%”无依据承诺的输出被 guardrail 拦截；拒绝后原稿保留
- **边界**：默认 trace 上报 OpenAI；涉及客户脱敏资料时要关闭或换自定义 processor。

### #13 Langfuse

- **GitHub**：https://github.com/langfuse/langfuse（核验：`v4.98.0`，commit `bc23fc345b81`，最近推送 2026-12-14，★ 38,599，许可：MIT 核心 + ee/ 企业目录）
- **能承接哪一步**：trace · 数据集 · 人工标注队列 · 成本
- **核心机制**：traces / sessions；prompt 管理；评测；数据集；人工标注队列（annotation queue）；自托管由 Postgres + ClickHouse + 对象存储组成。
- **可借用**：每次方案生成一条 trace；被人工退回或低分的 run 自动进标注队列；标注后进数据集做回归；看板上能按项目看模型、耗时、成本和修改差异。
- **环境四问**：客户端：自托管 Web 或云控制台；推理：不推理，只接收被观测应用的 trace；交接：不负责交接；产物：Postgres + ClickHouse + S3/Blob；记录 prompt、输出、分数、标注
- **模型选择方式**：手动切换。不参与模型路由；仅观察其他框架的路由结果。
- **证据状态**：**源码或文档可见** — 已核对 README 与许可证分界；未本地部署。
  - [GitHub · v4.98.0](https://github.com/langfuse/langfuse/tree/v4.98.0)
  - [标注队列文档](https://langfuse.com/docs/evaluation/evaluation-methods/annotation-queues)
  - [自托管文档](https://langfuse.com/self-hosting)
- **中文流程图（机制示意）**：调用：工作流上报 trace（模型、耗时、成本；本地/远端） → 筛查：低分 / 被拒 run（自动进队列；本地） → 人工：标注与修改理由（评分 + 失败模式；本地） → 数据：沉淀进 dataset（脱敏样本集；本地） → 回归：版本对比（改提示/换模型前后；本地）
- **试跑指令**：

```bash
git clone --depth 1 --branch v4.98.0 https://github.com/langfuse/langfuse.git
cd langfuse && docker compose up -d
# 打开 http://localhost:3000，创建 project key 后接到 LangGraph/LiteLLM
```
  - 输入：把 LangGraph 测试的 trace 或 `runs/langgraph/*.json` 转成一次 trace 导入
  - 动作：给被拒方案建一条标注任务，评分后加入 dataset
  - 通过条件：trace 里能看到节点耗时和模型；标注结果写入 dataset；重新跑一版能并排比较
- **边界**：自托管组件多（Postgres + ClickHouse + Redis + S3），轻量使用先上云或用评估框架替代。

### #14 Vibe Kanban

- **GitHub**：https://github.com/BloopAI/vibe-kanban（核验：`v0.1.48.1796459290`，commit `09576b3e6589`，最近推送 2026-12-05，★ 28,993，许可：Apache-2.0）
- **能承接哪一步**：任务看板 · 多 Agent · 独立 worktree · 审查
- **核心机制**：任务看板；可同时驱动 Claude Code、Codex、Gemini 等编码 Agent；每个任务一个 git worktree；带执行日志、审查、合并和重试。
- **可借用**：任务卡固定状态：To Do → In Progress → In Review → Done；一个任务一个隔离工作区；退回修改回到同一张卡，保留原日志，不新建任务。
- **环境四问**：客户端：桌面应用 / 本地 Web；也可自托管 Cloud；推理：由被调用的编码 Agent CLI 决定（各自账号或自定义端点）；交接：人工把任务卡分给某个 Agent；Review 列由人审查；无自动交接协议；产物：每任务独立 git worktree + 本地 SQLite；日志挂在任务卡上
- **模型选择方式**：手动切换 / 多智能体协作。每个任务手动选 Agent；并行跑多个 Agent，但不是自动任务路由。
- **证据状态**：**官方演示可见** — 已核对 README、自托管说明与仓库内看板截图；未运行。
  - [GitHub · v0.1.48](https://github.com/BloopAI/vibe-kanban/tree/v0.1.48.1796459290)
  - [看板截图原文件](https://github.com/BloopAI/vibe-kanban/blob/09576b3e6589abe3ee11d090fc1abd506bc39272/docs/images/cloud/project-kanban-board.png)
  - [自托管文档](https://vibekanban.com/docs/self-hosting/deploy-docker)
- **中文流程图（机制示意）**：建卡：To Do 任务卡（输入 + 通过条件；本地） → 分派：选 Agent 开始（独立 worktree；本地/远端） → 执行：In Progress + 日志（命令、文件、diff；本地/远端） → 审查：In Review（人工看 diff / 日志；本地） → 归档：Done 或退回同卡（合并 / 重跑；本地）
- **官方界面截图**：`assets/img/vibe-kanban.jpg` — Vibe Kanban 看板：To Do、In Progress、In Review、Done 四列，审查列有任务卡（仓库文档截图 `docs/images/cloud/project-kanban-board.png`，v0.1.48；截图展示的是云端项目看板。）
- **试跑指令**：

```bash
npx vibe-kanban@latest
# 打开本地界面，新建项目并指向一个只放 sample 文件的 git 仓库
```
  - 输入：`sample/site-brief.md` 作为任务描述和附件
  - 动作：把同一任务分别交给两个 Agent；审查后退回其中一个
  - 通过条件：每张卡有独立 worktree 与日志；退回后在同一张卡保留 v1 diff；Done 前主线未被改动
- **边界**：为编码任务设计，不是方案文档工作台；借它的看板状态与隔离方式。

### #15 Open WebUI

- **GitHub**：https://github.com/open-webui/open-webui（核验：`v0.14.0`，commit `f8e9e6cef585`，最近推送 2026-12-14，★ 161,072，许可：Open WebUI License（含品牌限制））
- **能承接哪一步**：本地模型 · 远端模型 · 知识库 · Pipelines
- **核心机制**：自托管 Web UI；接 Ollama 与 OpenAI 兼容接口；多模型切换；知识库 RAG；Tools / Functions / Pipelines；权限与离线使用。
- **可借用**：客户原始资料只在本地界面和本地模型里流转；把“脱敏”“字段校验”做成 Pipeline 前置/后置；模型选择器按“抽取 / 写作 / 评审”分组，而不是按厂商列。
- **环境四问**：客户端：浏览器访问本地服务（Docker / pip）；推理：Ollama 本地或已配置的远端 API；交接：无原生多 Agent 编排；可通过 Pipelines / Tools 扩展；产物：本地 SQLite/Postgres + 上传目录；聊天记录可导出
- **模型选择方式**：手动切换。模型选择器手动切换；按任务自动路由需写 Pipeline。
- **证据状态**：**官方演示可见** — 已核对 README 与官方 Demo 引用；未本地起服务。
  - [GitHub · v0.14.0](https://github.com/open-webui/open-webui/tree/v0.14.0)
  - [官方文档](https://docs.openwebui.com/)
  - [许可证文件](https://github.com/open-webui/open-webui/blob/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28/LICENSE)
- **中文流程图（机制示意）**：上传：现场资料（留在本地目录；本地） → 选择：模型 / 知识库（本地抽取或远端评审；本地） → 对话：生成方案草稿（可调 Tools；本地/远端） → 校验：Pipeline 后处理（schema/敏感词检查；本地） → 产物：复制 / 导出 / 存档（挂回项目；本地）
- **试跑指令**：

```bash
docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway \
  -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main
# 打开 http://localhost:3000
```
  - 输入：上传 `sample/site-brief.md` 到知识库；模型指向 Ollama qwen2.5-coder:7b
  - 动作：分别用本地模型和远端模型生成同一份约束清单
  - 通过条件：两次输出都在对话历史；知识库引用可点开；本地模式下断开外网仍能生成
- **边界**：适合人机对话，不提供强制的审批门、版本化和自动恢复；需要自己补流程。

### #16 LibreChat

- **GitHub**：https://github.com/LibreChat-AI/LibreChat（核验：`main（无 latest release）`，commit `e431522b4d41`，最近推送 2026-12-14，★ 48,213，许可：MIT）
- **能承接哪一步**：多模型 · Preset · Agents · MCP
- **核心机制**：多供应商聊天界面；Preset 保存模型与参数；Agents 可挂工具与 MCP；代码解释器；Artifacts；对话搜索；自托管与权限。
- **可借用**：一个客户或场景一个 Preset（模型 + 系统提示 + 工具权限）；把“看现场记录”到“出评审包”的对话集中在一个项目里，便于搜索和交接。
- **环境四问**：客户端：自托管 Web（Docker）；推理：配置各家 API key 或本地 OpenAI 兼容端点；交接：Agents 工具调用；多 Agent 自动交接未核验；产物：MongoDB + Meilisearch + 文件存储
- **模型选择方式**：手动切换。对话内手动切模型 / Preset；无内置任务路由。
- **证据状态**：**源码或文档可见** — 已核对 README 中多供应商、Agents、MCP、Artifacts 说明；未本地部署。
  - [GitHub · 2026-12-15 快照](https://github.com/LibreChat-AI/LibreChat/tree/e431522b4d414f09855f7e915a8396336e574f6f)
  - [官方文档](https://www.librechat.ai/docs)
  - [README（Agents / MCP）](https://github.com/LibreChat-AI/LibreChat/tree/e431522b4d414f09855f7e915a8396336e574f6f#readme)
- **中文流程图（机制示意）**：配置：Provider + Preset（模型、提示、工具；本地） → 对话：上传资料并提问（可调 MCP 工具；本地/远端） → 工具：计算 / 检索 / 文件（结果回填；本地/远端） → 人工：审阅并改稿（保留修改痕迹；本地） → 产物：Artifact / 导出（归档到项目；本地）
- **试跑指令**：

```bash
git clone --depth 1 https://github.com/LibreChat-AI/LibreChat.git
cd LibreChat && cp .env.example .env && docker compose up -d
```
  - 输入：配置一个本地 Ollama 端点与一个远端端点；上传 `sample/site-brief.md`
  - 动作：建 Preset 对比两个模型；用 Agents 加一个字段检查工具
  - 通过条件：同一对话可切换模型并保留上下文；Preset 可复用；导出文件包含工具调用记录
- **边界**：偏通用聊天；没有强约束的评审状态机，需靠使用规范补。

### #17 Langflow

- **GitHub**：https://github.com/langflow-ai/langflow（核验：`v1.14.0`，commit `cd11f7127294`，最近推送 2026-12-14，★ 157,279，许可：MIT）
- **能承接哪一步**：可视化编排 · 组件 · MCP · Playground
- **核心机制**：可视化 Flow 编辑器；组件（输入、模型、Agent、工具、逻辑）；MCP 支持；Playground 调试；可发布为 API；自托管。
- **可借用**：先用图把“资料 → 抽取 → 方案 → 评审 → 人工”的路径跑通，再决定哪些节点值得代码化；flow JSON 进 git，改动可对比。
- **环境四问**：客户端：本地 Web UI（Docker / pip）；推理：组件内配置模型供应商，本地/远端均可；交接：Flow 组件连线与 agent 组件；产物：Flow 定义、运行记录、数据库；可导出 JSON
- **模型选择方式**：手动切换 / 多智能体协作。每个模型组件单独配置；无自动路由。
- **证据状态**：**源码或文档可见** — 已核对 README 与文档入口；未实跑。
  - [GitHub · v1.14.0](https://github.com/langflow-ai/langflow/tree/v1.14.0)
  - [官方文档](https://docs.langflow.org/)
  - [README](https://github.com/langflow-ai/langflow/tree/v1.14.0#readme)
- **中文流程图（机制示意）**：输入：文件 / 文本（Chat Input；本地） → 抽取：模型组件（本地或远端；本地/远端） → 评审：Agent 组件（风险清单；本地/远端） → 检查：Playground（点开每个节点输出；本地） → 产物：Flow JSON + API（版本化与集成；本地）
- **试跑指令**：

```bash
pip install langflow
langflow run
# 打开 http://localhost:7860，新建 Flow
```
  - 输入：`sample/site-brief.md`
  - 动作：搭抽取 → 评审 → 人工确认，在 Playground 跑一遍
  - 通过条件：每个节点可单独查看输出；改一个提示后重跑只重算受影响节点（或整图重跑有记录）；flow JSON 可进 git
- **边界**：原型快，但复杂错误处理、版本迁移和权限控制弱于代码框架；不要把它直接当生产状态机。

### #18 Temporal

- **GitHub**：https://github.com/temporalio/temporal（核验：`v1.32.3`，commit `49b7ae56ed80`，最近推送 2026-12-14，★ 25,068，许可：MIT）
- **能承接哪一步**：事件历史 · Activity 重试 · Signal · 幂等
- **核心机制**：持久化工作流执行；事件历史可重放；Activity 有超时与重试策略；Signal/Query 与定时器；工作流版本控制。
- **可借用**：长流程不要放内存：每次模型调用是一个 Activity，单独设超时/重试；人工审批用 Signal；workflow id = 项目号；副作用写库前查幂等键。
- **环境四问**：客户端：本地 Worker 进程 + Temporal Server（Dev Server / Docker）；推理：不直接调模型；由 Activity 里的代码调用本地/远端模型；交接：Activity、子工作流；人工输入用 Signal；产物：Temporal 持久化存储（Postgres/MySQL/Cassandra）+ 你自己的产物库；事件历史保留全过程
- **模型选择方式**：手动切换。不负责模型路由；可在 Activity 里按配置选模型。
- **证据状态**：**源码或文档可见** — 已核对 README 与核心概念；未跑 Server。
  - [GitHub · v1.32.3](https://github.com/temporalio/temporal/tree/v1.32.3)
  - [Durable execution 文档](https://docs.temporal.io/encyclopedia/durable-execution)
  - [README](https://github.com/temporalio/temporal/tree/v1.32.3#readme)
- **中文流程图（机制示意）**：开始：Workflow 启动（workflow_id = 项目号；本地） → Activity：调模型（含超时）（重试策略独立；本地/远端） → 等待：Signal 等人工审批（不占内存，不轮询；本地） → 继续：写产物前查幂等键（重复请求直接返回旧结果；本地） → 历史：事件日志可重放（故障恢复不重跑已完成步；本地）
- **试跑指令**：

```bash
brew install temporal
temporal server start-dev
# 另开终端，按官方 Python/TS 示例启动 Worker
```
  - 输入：`sample/site-brief.md`；Activity 用假模型（延时 2s）先验证超时
  - 动作：把 Activity 超时设 1s 观察重试；再用 Signal 提交人工退回
  - 通过条件：UI 事件历史可见每次重试；已完成 Activity 不重跑；同一 workflow_id 不产生第二份终版
- **边界**：基础设施重、需要写 Worker 代码；团队 &lt; 5 人、流程 &lt; 10 步时属于过度设计。

### #19 Promptfoo

- **GitHub**：https://github.com/promptfoo/promptfoo（核验：`0.128.0`，commit `0476547ab3d6`，最近推送 2026-12-14，★ 28,392，许可：MIT）
- **能承接哪一步**：评测集 · 断言 · 多模型对比 · 红队
- **核心机制**：YAML 评测配置；多种 provider（含 Ollama/OpenAI 兼容）；断言（包含、JavaScript、LLM rubric）；数据集；红队测试；CI 集成；Web 查看器。
- **可借用**：拿 20–30 份脱敏现场资料做黄金集；断言写死底线：必须列出 5 类风险、验收指标要有样本量和起止点、不得编造数字；同一套题比较本地与远端模型。
- **环境四问**：客户端：本地 CLI + Web 查看器；可进 CI；推理：由配置的 provider 决定：本地 Ollama 或远端模型；交接：不负责交接；产物：本地 `promptfooconfig.yaml`、测试集、结果 JSON/HTML
- **模型选择方式**：手动切换 / 按任务路由。在配置里为不同测试/场景指定不同 provider；不是运行时任务路由器。
- **证据状态**：**源码或文档可见** — 已核对 README 与评测配置文档；未跑评测。
  - [GitHub · 0.128.0](https://github.com/promptfoo/promptfoo/tree/0.128.0)
  - [配置文档](https://www.promptfoo.dev/docs/configuration/guide/)
  - [README](https://github.com/promptfoo/promptfoo/tree/0.128.0#readme)
- **中文流程图（机制示意）**：题库：脱敏样本 + 断言（YAML 配置；本地） → 跑批：本地 / 远端模型（同一输入分别生成；本地/远端） → 判定：规则 + LLM rubric（缺项、幻觉、格式；本地） → 人工：只看失败样例（归类失效模式；本地） → 回归：改提示 / 换模型复跑（结果表对比；本地）
- **试跑指令**：

```bash
npx promptfoo@0.128.0 eval -c tests/promptfoo/promptfooconfig.yaml
npx promptfoo@0.128.0 view
```
  - 输入：`tests/promptfoo/promptfooconfig.yaml` 内置 1 条底线用例（可复制成 5 条）
  - 动作：对本地 Ollama 与远端模型各跑一遍，打开失败样例
  - 通过条件：至少 4 条断言可执行；结果表能看到每个用例通过/失败和原因；失败样例包含原始输出
- **边界**：评测集质量决定结论；断言太容易全过、太难全挂，需要先人工标 5–10 条校准。

### #20 Ollama

- **GitHub**：https://github.com/ollama/ollama（核验：`v0.40.22`，commit `49c304e6be21`，最近推送 2026-12-14，★ 190,235，许可：MIT）
- **能承接哪一步**：本地模型运行时 · OpenAI 兼容 API · 离线
- **核心机制**：本地模型运行时；REST API 与 OpenAI 兼容端点；模型拉取与常驻；并发、上下文长度等运行参数；支持工具/结构化输出（随模型与版本）。
- **可借用**：原始资料只进本地模型；小模型做抽取和分类，远端模型只接收脱敏后的结构化摘要；通过 LiteLLM 暴露统一别名，工作流不感知底层是本地还是远端。
- **环境四问**：客户端：本地 CLI / HTTP API（默认 11434）；推理：本机 CPU / GPU；交接：不负责交接；产物：本地模型目录与调用结果；不自动上传
- **模型选择方式**：手动切换。按请求指定模型；自动路由需外层网关或代码。
- **证据状态**：**实测通过** — 本机 Ollama 0.40.22 运行 qwen2.5-coder:7b，完成单模型基线与 LangGraph 本地抽取（约 20 tok/s）；qwen3:4b 思考模式输出不稳定，未用于正式试跑。耗时见 docs/test-report.md。
  - [GitHub · v0.40.22](https://github.com/ollama/ollama/tree/v0.40.22)
  - [API 文档](https://github.com/ollama/ollama/blob/main/docs/api.md)
  - [OpenAI 兼容说明](https://docs.ollama.com/api/openai-compatibility)
- **中文流程图（机制示意）**：启动：ollama serve（本地 11434；本地） → 加载：qwen2.5-coder:7b（常驻内存；本地） → 调用：抽取 / 分类（OpenAI 兼容端点；本地） → 校验：字段与引用检查（脚本兜底；本地） → 回传：只把脱敏摘要给远端（原文不出本机；本地）
- **试跑指令**：

```bash
ollama serve
ollama pull qwen2.5-coder:7b
curl http://127.0.0.1:11434/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d @tests/ollama/request.json
```
  - 输入：`tests/ollama/request.json` 内是 `sample/site-brief.md` 的脱敏文本
  - 动作：让 qwen2.5-coder:7b 抽取约束清单；断网重复一次
  - 通过条件：返回结构化清单且含至少 3 条出处；断网时仍成功；记录首 token 与总耗时
- **边界**：本地 4B 模型会漏项、格式不稳；必须加 schema 校验、重试和人工复核，不能直接给客户。

## 4. 组合建议与缺口

- **最小可用组合**：Archon（外层流程与人工审批）+ LangGraph（节点级状态、超时/退回）+ LiteLLM（本地/远端别名与回退）+ Promptfoo / Langfuse（评测与证据）。
- **少写代码替代**：Dify 或 n8n 作为整包；代价是自定义恢复逻辑、版本化与本地模型治理受平台约束。
- **当前缺口**：没有项目同时把“机器人现场约束抽取、方案评审、人工审批、本地/远端模型路由、可恢复执行”做成开箱即用的机器人专用工作台。最值得自己补的是：方案评审 schema、红队规则备份、按项目归档证据。
