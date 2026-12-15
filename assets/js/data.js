window.SITE_DATA = {
  "meta": {
    "retrieved": "2026-12-15",
    "unified_task": "机加车间夜间巡检与越界告警：方案评审包",
    "weights": {
      "business": 40,
      "collab": 30,
      "trace": 20,
      "maint": 10
    },
    "queries": [
      "robot site survey proposal workflow",
      "multi-agent human approval workflow",
      "local remote LLM router fallback",
      "agent checkpoint resume timeout",
      "workflow human-in-the-loop",
      "机器人 方案 评审 工作流",
      "多智能体 人工审批 恢复"
    ],
    "scope": "2026-12-15 仍活跃、可自托管或本地运行、覆盖“任务分配/模型路由/人工审查/失败恢复”至少一段的开源项目；排除已归档（如 microsoft/autogen、Roo-Code、Flowise）与纯模型训练/纯机器人控制栈。",
    "stars_note": "Stars 为 2026-12-15 通过 GitHub REST API 读取的快照，只在同分时参考，不进入加权总分。"
  },
  "projects": [
    {
      "rank": 1,
      "id": "archon",
      "name": "Archon",
      "repo": "coleam00/Archon",
      "url": "https://github.com/coleam00/Archon",
      "stars": 24117,
      "license": "MIT",
      "version": "v0.19.0",
      "commit": "d224328b4f8ea0892d79bf07f4648a6b04f45386",
      "pushed": "2026-12-14",
      "category": "编排与审批",
      "kicker": "先审后做",
      "summary": "把评审 SOP 写成 YAML；节点该停就停，等人回答后再继续。",
      "step": "流程编排 · 人工审批 · 运行审计",
      "mechanism": "YAML 工作流把步骤固定成图：Agent 判断、脚本计算、`wait` 节点暂停等人。运行状态、事件日志、对话记录和单次成本写进自己的 SQLite 或 Postgres；CLI 与 Web 控制台共享同一份运行记录。",
      "borrow": "把“什么情况必须停下来问人”写进流程，不靠聊天里提醒。审批项固定写清四件事：发生了什么、为什么需要你、建议怎么选、有哪些选项；回答写回运行记录，下一次接着跑。",
      "run": {
        "client": "本地 CLI；`archon serve` 提供本地 Web 控制台",
        "inference": "由 Provider 决定：Claude Code、Codex 或 Pi 的运行时（默认走各自账号的远端模型）",
        "handoff": "Provider 切换 + 工作流节点/子流程串行交接；没有内置任务路由器",
        "artifacts": "本地 SQLite（可换 Postgres）+ git worktree；事件日志、对话记录、成本都在库里"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "Provider 在配置时选；节点/子流程负责分工。按任务自动挑模型需要自己写路由或借助外部网关。",
      "evidence": "实测通过",
      "evidence_note": "本机 v0.19.0 跑通无模型 Provider 的 bash + wait 工作流：暂停后 approve，已完成 check 节点被跳过（prior_success）；reject 分支 export 被跳过、未生成终版，v1 哈希不变。含 Agent 的完整工作流未测。",
      "flow": [
        {
          "k": "输入",
          "t": "现场资料 + 评审规则",
          "s": "brief / 图纸 / 清单",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "脚本",
          "t": "证据与字段校验",
          "s": "必填项、出处、数值单位",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "Agent",
          "t": "抽取与方案判断",
          "s": "按 YAML 节点提示执行",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "wait · 审批门",
          "s": "通过 / 退回补证",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "归档或补齐后重跑",
          "s": "事件日志 + 版本化产物",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v0.19.0",
          "url": "https://github.com/coleam00/Archon/tree/v0.19.0"
        },
        {
          "label": "审批节点指南",
          "url": "https://archon.diy/guides/approval-nodes/"
        },
        {
          "label": "attention schema 源码",
          "url": "https://github.com/coleam00/Archon/blob/d224328b4f8ea0892d79bf07f4648a6b04f45386/packages/workflows/src/schemas/run-attention.ts"
        }
      ],
      "trial": {
        "cmd": "# 在本仓库根目录执行\ncurl -fsSL https://archon.diy/install | bash\nmkdir -p tests/archon/run && cd tests/archon/run && git init\nmkdir -p .archon/workflows sample runs/archon\ncp ../../../sample/site-brief.md sample/\ncp ../../../docs/trials/archon-patrol.yaml .archon/workflows/patrol-review.yaml\narchon workflow run patrol-review \"评审机加车间夜间巡检方案包\" --no-worktree",
        "input": "`sample/site-brief.md` 脱敏样本 + 自定义 YAML（含校验脚本、wait 审批、退回分支）",
        "action": "跑完抽取 → 等待人工 → 分别用 approve / reject 恢复",
        "pass": "两次恢复后事件日志完整；reject 不生成终版；artifact 目录保留 v1；重复审批不产生第二份终版"
      },
      "caveat": "主场景是软件工程；机器人方案评审需要自己写 YAML。默认 Provider 是 Claude Code/Codex/Pi，本地模型要改 Provider 的自定义端点。",
      "scores": {
        "business": 38,
        "collab": 25,
        "trace": 19.5,
        "maint": 9.0,
        "total": 91.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 2,
      "id": "langgraph",
      "name": "LangGraph",
      "repo": "langchain-ai/langgraph",
      "url": "https://github.com/langchain-ai/langgraph",
      "stars": 46321,
      "license": "MIT",
      "version": "1.3.3",
      "commit": "3b44c564de6a858f6996d90ee6ad1ea1097d25cd",
      "pushed": "2026-12-14",
      "category": "编排与审批",
      "kicker": "状态图底座",
      "summary": "用一张状态图管住抽取、评审、人工中断和恢复。",
      "step": "状态机 · checkpoint · 人工中断 · 时间旅行",
      "mechanism": "StateGraph 定义节点和条件边；checkpointer 按 `thread_id` 持久化每一步状态；`interrupt()` 把人工决定变成可恢复的返回值；支持重试策略、子图和回到历史 checkpoint 重跑。",
      "borrow": "一个项目一个 `thread_id`；每个节点后都落 checkpoint；人工退回是 `interrupt` 返回的决定，不是把整个流程从头跑；超时只重试当前节点而不是整条链。",
      "run": {
        "client": "任何 Python / JS 进程；LangGraph Studio 是本地调试界面",
        "inference": "由节点里的模型客户端决定：可接 Ollama 本地模型，也可接远端 API",
        "handoff": "子图、条件边或 supervisor 模式；模型与交接都由你显式写出来",
        "artifacts": "checkpointer 数据库（内存 / SQLite / Postgres）+ 你自己的产物目录；LangSmith 可选"
      },
      "routing": [
        "手动切换",
        "按任务路由",
        "多智能体协作"
      ],
      "routing_note": "路由节点和每个节点用哪个模型都由代码决定；同一张图可以“本地模型抽取 + 远端模型评审”。没有开箱即用的自动路由。",
      "evidence": "实测通过",
      "evidence_note": "本机 1.3.3 + Ollama qwen2.5-coder:7b 跑通抽取 → 评审 → 人工中断 → 退回补证 → v2 审批；验证超时重试/回退、已完成节点不重跑、重复导出拦截。发现：7B 模型评审偏泛，红队评审需更强模型或规则备份。详见 docs/test-report.md。",
      "shot": {
        "src": "assets/img/langgraph-studio.jpg",
        "alt": "LangGraph Studio 界面：左侧是 callModel 状态图，右侧是 Thread 输入和输出面板",
        "credit": "仓库自带示例截图 `libs/cli/js-examples/static/studio.png`，v1.3.3（3b44c56）。",
        "kind": "官方界面截图"
      },
      "flow": [
        {
          "k": "输入",
          "t": "脱敏现场资料",
          "s": "thread_id = 项目号",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "节点",
          "t": "约束抽取",
          "s": "本地 7B + 结构校验",
          "kind": "agent",
          "where": "local"
        },
        {
          "k": "节点",
          "t": "红队评审",
          "s": "找无依据结论与漏项",
          "kind": "agent",
          "where": "remote"
        },
        {
          "k": "中断",
          "t": "interrupt() 等人",
          "s": "approve / reject + 理由",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "版本化 JSON + Markdown",
          "s": "checkpoint 可回溯",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · 1.3.3",
          "url": "https://github.com/langchain-ai/langgraph/tree/1.3.3"
        },
        {
          "label": "Interrupts 文档",
          "url": "https://docs.langchain.com/oss/python/langgraph/interrupts"
        },
        {
          "label": "time-travel 测试源码",
          "url": "https://github.com/langchain-ai/langgraph/blob/3b44c564de6a858f6996d90ee6ad1ea1097d25cd/libs/langgraph/tests/test_time_travel.py"
        }
      ],
      "trial": {
        "cmd": "python3 -m venv .venv && source .venv/bin/activate\npip install -U langgraph langgraph-checkpoint-sqlite\npython tests/langgraph/run_demo.py --mode normal",
        "input": "`sample/site-brief.md`；本地 Ollama `qwen2.5-coder:7b`（OpenAI 兼容端点）",
        "action": "依次跑 normal / reject / timeout 三种模式，并重放同一审批",
        "pass": "三种模式都生成 `runs/langgraph/*.json`；reject 后保留 v1 并回退到补证节点；timeout 只重试当前节点；重复审批不生成第二份终版"
      },
      "caveat": "它是库，不是成品工作台；界面、权限、存储、重试策略都要自己写。",
      "scores": {
        "business": 35,
        "collab": 27,
        "trace": 20,
        "maint": 9.0,
        "total": 91.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 3,
      "id": "dify",
      "name": "Dify",
      "repo": "langgenius/dify",
      "url": "https://github.com/langgenius/dify",
      "stars": 163062,
      "license": "修改版 Apache 2.0（多租户限制）",
      "version": "1.21.0",
      "commit": "e3f7da09e621a7a526a4adecba8cc9a2124b783d",
      "pushed": "2026-12-14",
      "category": "业务工作流",
      "kicker": "可视化流水线",
      "summary": "把知识库、模型、工作流和人工表单放进一个可自托管的后台。",
      "step": "业务工作流 · 知识库 · Human Input · 多模型",
      "mechanism": "可视化 Workflow / Chatflow；RAG 知识库；模型供应商管理（专有模型与 OpenAI 兼容自托管模型）；Human Input 节点暂停运行，提交表单后继续；Agent 节点与运行日志。",
      "borrow": "把“等客户补资料”“等方案负责人签字”做成 Human Input 节点，表单字段就是必须补齐的证据；历史方案放知识库，不塞进系统提示词；每个方案应用独立版本。",
      "run": {
        "client": "浏览器访问自托管 Web 前端（Docker Compose）；也可用官方云",
        "inference": "在工作流节点配置模型供应商：远端 API 或内网 OpenAI 兼容服务",
        "handoff": "节点连线、Agent 节点、会话变量；多智能体需要显式编排",
        "artifacts": "Postgres、Redis、对象存储卷；运行日志与标注保存在应用库"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "每个 LLM/Agent 节点单独选模型；自动路由要另加条件分支。",
      "evidence": "实测受限",
      "evidence_note": "源码/文档已核对（含 Human Input 节点源码）；本机无可用 Docker daemon（Colima 缺模板、Docker Desktop 未安装），完整服务未拉起；compose 复现步骤已给出。",
      "flow": [
        {
          "k": "输入",
          "t": "上传资料 / 表单",
          "s": "PDF、表格、现场记录",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "检索",
          "t": "知识库召回",
          "s": "历史方案 + 风险库",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "节点",
          "t": "方案生成",
          "s": "LLM / Agent 节点",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "Human Input",
          "s": "暂停，等补充/签字",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "运行结果与日志",
          "s": "继续 / 退回重写",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · 1.21.0",
          "url": "https://github.com/langgenius/dify/tree/1.21.0"
        },
        {
          "label": "Human Input 表单源码",
          "url": "https://github.com/langgenius/dify/blob/e3f7da09e621a7a526a4adecba8cc9a2124b783d/api/core/workflow/human_input_forms.py"
        },
        {
          "label": "暂停原因源码",
          "url": "https://github.com/langgenius/dify/blob/e3f7da09e621a7a526a4adecba8cc9a2124b783d/api/core/workflow/nodes/human_input/pause_reason.py"
        }
      ],
      "trial": {
        "cmd": "git clone --depth 1 --branch 1.21.0 https://github.com/langgenius/dify.git\ncd dify/docker && cp .env.example .env\ndocker compose up -d\ndocker compose ps",
        "input": "在本地控制台导入 `sample/site-brief.md` 作为知识库文档",
        "action": "搭 5 节点工作流：资料检索 → 方案生成 → Human Input → 通过导出 / 退回重写",
        "pass": "`docker compose ps` 健康；运行到 Human Input 时状态为等待；提交后继续；日志可见节点耗时和输出"
      },
      "caveat": "多租户商用受附加条款限制；自托管要维护 Postgres/Redis/向量库/对象存储，资源开销不低。",
      "scores": {
        "business": 37,
        "collab": 25,
        "trace": 16,
        "maint": 8.0,
        "total": 86.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 4,
      "id": "n8n",
      "name": "n8n",
      "repo": "n8n-io/n8n",
      "url": "https://github.com/n8n-io/n8n",
      "stars": 214154,
      "license": "Sustainable Use License（fair-code）",
      "version": "n8n@3.5.8",
      "commit": "b8ff973a875211ae94221516877afbe91aff97e3",
      "pushed": "2026-12-14",
      "category": "业务工作流",
      "kicker": "连接器最多",
      "summary": "用 Wait 表单把客户、销售、研发的审批串成可执行的流程。",
      "step": "节点编排 · Wait 审批 · 执行历史 · 集成",
      "mechanism": "可视化节点加代码；AI Agent 节点；Wait / Form 节点通过 webhook 恢复执行；Executions 保存每次运行并可重试；内置 1500+ 集成，可自托管。",
      "borrow": "Wait 节点的 Form 就是人工审批门；退回走另一条分支而不是删掉执行；每次执行有独立 execution id，可以对照日志查哪一步改了产物。",
      "run": {
        "client": "自托管 Web 编辑器（Node / Docker）或 n8n Cloud",
        "inference": "在 AI 节点绑定模型凭证：远端 API 或内网 OpenAI 兼容端点",
        "handoff": "AI Agent 工具调用、子工作流；多智能体要显式编排",
        "artifacts": "执行数据在 n8n 数据库；文件产物写入外部存储节点（S3 / Drive / 数据库）"
      },
      "routing": [
        "手动切换",
        "按任务路由",
        "多智能体协作"
      ],
      "routing_note": "不同节点可绑不同凭证；用 Switch 节点按字段路由；Agent 节点可调用子工作流。",
      "evidence": "官方演示可见",
      "evidence_note": "已核对 README、官方界面截图和 Wait/Form 源码；未在本机起服务。",
      "shot": {
        "src": "assets/img/n8n-workflow.jpg",
        "alt": "n8n 工作流编辑器：Gmail 触发、AI 抽取、草稿生成与 Slack 通知节点相连",
        "credit": "仓库 README 截图 `assets/n8n-screenshot-readme.png`，v3.5.8（b8ff973）。",
        "kind": "官方界面截图"
      },
      "flow": [
        {
          "k": "触发",
          "t": "表单 / 消息 / Webhook",
          "s": "客户资料进入",
          "kind": "input",
          "where": "either"
        },
        {
          "k": "脚本",
          "t": "脱敏与字段整理",
          "s": "Code 节点",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "Agent",
          "t": "生成方案草稿",
          "s": "LLM 节点 + 工具",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "Wait · 审批表单",
          "s": "通过 / 退回原因",
          "kind": "human",
          "where": "either"
        },
        {
          "k": "产物",
          "t": "归档 + 通知",
          "s": "外部存储 / 消息",
          "kind": "output",
          "where": "either"
        }
      ],
      "links": [
        {
          "label": "GitHub · n8n@3.5.8",
          "url": "https://github.com/n8n-io/n8n/tree/n8n@3.5.8"
        },
        {
          "label": "许可证说明",
          "url": "https://github.com/n8n-io/n8n/blob/b8ff973a875211ae94221516877afbe91aff97e3/LICENSE.md"
        },
        {
          "label": "Wait 表单源码",
          "url": "https://github.com/n8n-io/n8n/blob/b8ff973a875211ae94221516877afbe91aff97e3/packages/cli/src/webhooks/waiting-forms.ts"
        }
      ],
      "trial": {
        "cmd": "npx n8n@3.5.8 start\n# 打开 http://localhost:5678，按 docs/trials/n8n-patrol.md 建 5 个节点",
        "input": "Webhook 表单提交 `sample/site-brief.md` 的文本与附件",
        "action": "跑通“生成 → Wait → 通过/退回”两条分支",
        "pass": "Executions 里两条运行都有完整节点输入输出；退回分支不写终版；重试同一 execution 不重复发通知"
      },
      "caveat": "Sustainable Use License 不是 OSI 开源许可证：允许内部业务使用，转售/多租户有限制。",
      "scores": {
        "business": 35,
        "collab": 25,
        "trace": 16.5,
        "maint": 8.5,
        "total": 85.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 5,
      "id": "openhands",
      "name": "OpenHands",
      "repo": "OpenHands/OpenHands",
      "url": "https://github.com/OpenHands/OpenHands",
      "stars": 95548,
      "license": "MIT",
      "version": "v1.54.0",
      "commit": "c54414159185a00b32d5e1b108ddb3c4cc21fc8c",
      "pushed": "2026-12-14",
      "category": "智能体客户端",
      "kicker": "多后端控制台",
      "summary": "一个本地控制台，切换不同智能体和本地/远程/云端后端。",
      "step": "智能体选择 · 本地/远程后端 · 沙盒 · 审查",
      "mechanism": "Agent Canvas 本地控制台：在同一对话里选 OpenHands、Claude Code、Codex、Gemini、OpenCode 等 Agent；后端可切本地、Docker、VM 或云端；支持自动化、集成与沙盒。",
      "borrow": "把“在哪跑”和“在哪审”分开：控制台只做调度、对话和审查，产物落在独立 workspace；换 Agent 或后端不丢原 workspace。",
      "run": {
        "client": "本地桌面/Web 控制台（默认 `http://localhost:8000`）",
        "inference": "由所选 Agent 后端决定：云端账号、远程 VM 或自托管模型",
        "handoff": "手动切换 Agent 与后端；多 Agent 通过 ACP 接入，不是自动任务分配",
        "artifacts": "沙盒/工作区文件系统 + 对话记录；git 变更可审查"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "每个对话手动选 Agent 和后端；任务在多 Agent 间的分配由人或自动化脚本决定。",
      "evidence": "官方演示可见",
      "evidence_note": "已核对 README、后端文档与仓库内 Agent 选择界面截图；未在本机启动完整服务。",
      "shot": {
        "src": "assets/img/openhands-agents.jpg",
        "alt": "OpenHands 选择 Agent 界面：OpenHands、Claude Code、Codex、Gemini CLI 四个选项",
        "credit": "仓库截图 `.github/pr-assets/pr-16975-agent-canvas-loopback.png`，v1.54.0（c544141）。",
        "kind": "官方界面截图"
      },
      "flow": [
        {
          "k": "选择",
          "t": "Agent + 后端",
          "s": "OpenHands / Claude Code / Codex…",
          "kind": "input",
          "where": "either"
        },
        {
          "k": "执行",
          "t": "隔离沙盒 / 工作区",
          "s": "命令、文件、补丁",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "产物",
          "t": "diff 与运行记录",
          "s": "文件留在 workspace",
          "kind": "step",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "审查 / 接受或丢弃",
          "s": "不把未审变更写回主线",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "归档",
          "t": "保留或合并",
          "s": "对话挂到交付物",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v1.54.0",
          "url": "https://github.com/OpenHands/OpenHands/tree/v1.54.0"
        },
        {
          "label": "后端切换文档",
          "url": "https://docs.openhands.dev/openhands/usage/agent-canvas/backends"
        },
        {
          "label": "截图原文件",
          "url": "https://github.com/OpenHands/OpenHands/blob/c54414159185a00b32d5e1b108ddb3c4cc21fc8c/.github/pr-assets/pr-16975-agent-canvas-loopback.png"
        }
      ],
      "trial": {
        "cmd": "npm install -g @openhands/agent-canvas\nagent-canvas\n# 打开 http://localhost:8000；或按 README 用 Docker Sandbox",
        "input": "一个只含 `sample/site-brief.md` 的空仓库",
        "action": "用同一个任务分别交给两个 Agent（或本地/远程后端），比较产物与日志",
        "pass": "切换后原 workspace 仍可访问；两次运行各自留下完整对话与 diff；人工审查前不改主线"
      },
      "caveat": "强项是编码/工程自动化，不是非标方案评审；多 Agent 是并列入口，不是自动路由与交接。",
      "scores": {
        "business": 31,
        "collab": 26,
        "trace": 17.5,
        "maint": 9.0,
        "total": 83.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 6,
      "id": "mastra",
      "name": "Mastra",
      "repo": "mastra-ai/mastra",
      "url": "https://github.com/mastra-ai/mastra",
      "stars": 30187,
      "license": "Apache-2.0（ee/ 目录除外）",
      "version": "@mastra/core@1.89.0",
      "commit": "ff6617605a69816287e399c09a1c5595f7aa7ca9",
      "pushed": "2026-12-14",
      "category": "编排与审批",
      "kicker": "暂停再恢复",
      "summary": "TypeScript 工作流用 suspend / resume 把审批和恢复做成一等能力。",
      "step": "工作流 · suspend/resume · 快照 · 评测",
      "mechanism": "图工作流；Agent 或步骤可以 `suspend` 等输入，状态用 snapshot 存起来，`resume` 从断点继续；内置 evals、scorers、可观测性；Mastra Studio 本地调试。",
      "borrow": "审批不要写成 while 循环轮询；直接 suspend，把“缺什么、等谁、恢复后从哪一步继续”写进 snapshot；每个方案跑 scorer，分数和失败原因留在 Studio 里。",
      "run": {
        "client": "Node/TypeScript 应用；Mastra Studio 本地 `http://localhost:4111`",
        "inference": "模型供应商配置，可接 OpenAI 兼容的本地或远端端点",
        "handoff": "Agent 网络、工作流步骤、子工作流",
        "artifacts": "存储适配器（LibSQL / Postgres 等）保存 workflow snapshot；Studio 查看运行"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "每个 agent/步骤单独配模型；自动路由需写条件分支。",
      "evidence": "官方演示可见",
      "evidence_note": "已核对 README、suspend/resume 文档、workflow-snapshot 源码；未在本机搭 Node 工程。",
      "shot": {
        "src": "assets/img/mastra-studio.jpg",
        "alt": "Mastra Studio 深色界面：中心研究主题向四周展开知识节点",
        "credit": "仓库文档截图 `docs/static/img/knowledge/studio-graph-focus.png`，@mastra/core 1.89.0；这是知识图谱视图，不是工作流画布。",
        "kind": "官方界面截图"
      },
      "flow": [
        {
          "k": "输入",
          "t": "现场资料",
          "s": "结构化入口",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "步骤",
          "t": "Agent 抽取",
          "s": "输出 constraints / risks",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "暂停",
          "t": "suspend 等审批",
          "s": "snapshot 落库",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "恢复",
          "t": "resume + 评审",
          "s": "从断点继续，不重跑前序",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "产物",
          "t": "方案包 + 快照",
          "s": "可回看、可重试",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · 主分支（2026-12-15）",
          "url": "https://github.com/mastra-ai/mastra/tree/ff6617605a69816287e399c09a1c5595f7aa7ca9"
        },
        {
          "label": "Suspend & resume 文档",
          "url": "https://github.com/mastra-ai/mastra/blob/ff6617605a69816287e399c09a1c5595f7aa7ca9/docs/src/content/en/docs/workflows/suspend-and-resume.mdx"
        },
        {
          "label": "workflow snapshot 源码",
          "url": "https://github.com/mastra-ai/mastra/blob/ff6617605a69816287e399c09a1c5595f7aa7ca9/packages/core/src/storage/workflow-snapshot.ts"
        }
      ],
      "trial": {
        "cmd": "npm create mastra@latest patrol-workbench\ncd patrol-workbench && npm install\nnpm run dev\n# 打开 http://localhost:4111，新建 workflow",
        "input": "`sample/site-brief.md`；本地/远端模型二选一配置",
        "action": "跑到审批步骤触发 suspend；分别用 approve、reject 两条 resume 路径恢复",
        "pass": "Studio 里 suspend 状态带 snapshot；resume 后不重复执行前序步骤；reject 保留 v1 并进入补证分支"
      },
      "caveat": "TypeScript 生态；主分支快照版本与 npm 包版本号可能不同步，复现时以 tag 为准。",
      "scores": {
        "business": 32,
        "collab": 25,
        "trace": 18,
        "maint": 8.5,
        "total": 83.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 7,
      "id": "crewai",
      "name": "CrewAI",
      "repo": "crewAIInc/crewAI",
      "url": "https://github.com/crewAIInc/crewAI",
      "stars": 61872,
      "license": "MIT",
      "version": "1.15.52",
      "commit": "f80a0fc2ef2704db64432ff11b74a7ee33db0915",
      "pushed": "2026-12-14",
      "category": "多智能体",
      "kicker": "角色分工",
      "summary": "用 Crew 做分工，用 Flow 管步骤、状态和人工输入。",
      "step": "多 Agent 角色 · 任务护栏 · Flow · 记忆",
      "mechanism": "Agents / Tasks / Crews；顺序或层级 manager 委派；Flows 事件驱动、带状态和分支；支持 human input、guardrails、记忆、checkpointing 与结构化输出。",
      "borrow": "把抽取、写方案、红队评审拆成三个角色；每个 Task 固定输出 schema 和 guardrail；用 Flow 包住 Crew，审批和退回由 Flow 管，不让 Crew 自己决定。",
      "run": {
        "client": "Python 进程 / CLI；商业 AMP 控制台可选",
        "inference": "通过 LiteLLM 接远端或本地模型（Ollama 等）",
        "handoff": "Crew 的 manager 委派、任务依赖、Flow 事件",
        "artifacts": "本地文件 + memory 存储；checkpointing 需配置；trace 可接 AMP 或第三方"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "按 Agent 配不同 LLM；manager 负责委派；无内置按任务类型路由。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 中 Flows / human input / checkpointing 说明与官方文档链接；未实跑。",
      "flow": [
        {
          "k": "输入",
          "t": "现场资料包",
          "s": "brief + 清单",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "Crew A",
          "t": "约束抽取",
          "s": "结构化 Task 输出",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "Crew B",
          "t": "方案 + 风险",
          "s": "方案工程师角色",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "Crew C",
          "t": "红队评审",
          "s": "guardrail 拦截绝对化承诺",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "Flow 审批 → 归档",
          "s": "approve / reject",
          "kind": "human",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · 1.15.52",
          "url": "https://github.com/crewAIInc/crewAI/tree/1.15.52"
        },
        {
          "label": "Human input 文档",
          "url": "https://docs.crewai.com/en/learn/human-input-on-execution"
        },
        {
          "label": "README（Flows / checkpoint）",
          "url": "https://github.com/crewAIInc/crewAI/tree/1.15.52#flows"
        }
      ],
      "trial": {
        "cmd": "python3 -m venv .venv && source .venv/bin/activate\npip install crewai\ncrewai create crew patrol_review\ncd patrol_review && crewai install && crewai run",
        "input": "`sample/site-brief.md`；通过环境变量把 LLM 指向本地 Ollama 或远端",
        "action": "抽取 Crew → 方案 Crew → 评审 Crew；中间插 human input",
        "pass": "三个 Task 都产出合法 JSON；评审 Crew 至少指出 1 条无依据结论；拒绝后保留原稿"
      },
      "caveat": "多 Agent 自由发挥容易发散；必须用 Flow 固定步骤和结构化输出，否则成本和结果都不稳定。",
      "scores": {
        "business": 34,
        "collab": 24,
        "trace": 15.5,
        "maint": 9.0,
        "total": 82.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 8,
      "id": "agent-framework",
      "name": "Microsoft Agent Framework",
      "repo": "microsoft/agent-framework",
      "url": "https://github.com/microsoft/agent-framework",
      "stars": 344,
      "license": "MIT",
      "version": "python-1.27.0",
      "commit": "1d7f293a888ab895824eb0b7375128eab096bbc8",
      "pushed": "2026-12-14",
      "category": "多智能体",
      "kicker": "显式交接",
      "summary": "把 handoff、checkpoint、人工介入和 OpenTelemetry 做进图工作流。",
      "step": "handoff 图 · checkpoint · HITL · 可观测",
      "mechanism": "Python / .NET / Go；图工作流支持顺序、并发、handoff、群组协作；checkpointing、流式输出、human-in-the-loop；内置 OpenTelemetry；DevUI 调试。",
      "borrow": "交接要画成图，不要靠提示词说“请找评审 agent”；每个 handoff 节点检查输入 schema；用 OTel 追踪跨 agent 的一次运行。",
      "run": {
        "client": "Python / .NET 应用；DevUI 本地调试",
        "inference": "通过框架连接器接各家模型（以官方 connector 为准）",
        "handoff": "显式 handoff / 群组协作 / 子工作流",
        "artifacts": "checkpoint 存储由应用配置；运行 trace 走 OTel"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "agent 可单独指定模型；handoff 由工作流图定义；无任务自动路由。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README（checkpoint / HITL / OTel / DevUI）。注意：旧仓库 microsoft/autogen 已于 2026-11-12 归档，本仓库是继任项目，星数低是因为新迁入。",
      "flow": [
        {
          "k": "输入",
          "t": "任务与材料",
          "s": "Workflow 起点",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "handoff",
          "t": "triage → 抽取 Agent",
          "s": "显式边与 schema",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "并行",
          "t": "方案 / 风险双评审",
          "s": "fan-out / fan-in",
          "kind": "step",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "checkpoint 后批准",
          "s": "暂停等人",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "输出 + OTel trace",
          "s": "跨 agent 可追踪",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · python-1.27.0",
          "url": "https://github.com/microsoft/agent-framework/tree/python-1.27.0"
        },
        {
          "label": "工作流示例",
          "url": "https://github.com/microsoft/agent-framework/tree/python-1.27.0/python/samples/03-workflows"
        },
        {
          "label": "旧 AutoGen 归档状态",
          "url": "https://github.com/microsoft/autogen"
        }
      ],
      "trial": {
        "cmd": "git clone --depth 1 --branch python-1.27.0 https://github.com/microsoft/agent-framework.git\ncd agent-framework/python && pip install -e .\npython samples/03-workflows/checkpoint/checkpoint_with_human_in_the_loop.py",
        "input": "`sample/site-brief.md` 作为 workflow 输入",
        "action": "按样本改一个 handoff + 人工审批的图工作流",
        "pass": "DevUI 能看到每个 agent 输入输出；checkpoint 在审批前落盘；批准后不重跑前序"
      },
      "caveat": "项目新迁入，生态与示例还在补齐；生产使用要锁版本。",
      "scores": {
        "business": 33,
        "collab": 25,
        "trace": 17,
        "maint": 7.0,
        "total": 82.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 9,
      "id": "adk",
      "name": "Google ADK",
      "repo": "google/adk-python",
      "url": "https://github.com/google/adk-python",
      "stars": 22661,
      "license": "Apache-2.0",
      "version": "v2.16.1",
      "commit": "448bbf9ecd82eb2623c262958d30d786cffe4ed3",
      "pushed": "2026-12-14",
      "category": "多智能体",
      "kicker": "任务级委派",
      "summary": "用 Workflow + Task API 把 agent 之间的委派做成结构化协议。",
      "step": "图工作流 · Task API · 重试 · 人工介入",
      "mechanism": "Workflow 运行时支持 fan-out/fan-in、循环、重试、状态管理、动态节点、human-in-the-loop 和嵌套工作流；Task API 管 agent-to-agent 多轮委派；带本地开发 UI 与评测能力。",
      "borrow": "Task API 的“任务、输入、输出 schema、谁负责”四件事显式定义；重试策略放工作流层，不写进提示词；每个子任务有独立状态。",
      "run": {
        "client": "本地 Python / `adk web` 开发 UI",
        "inference": "模型连接器（Gemini / Vertex，或经兼容层接其他模型）",
        "handoff": "Task API、子 agent、顺序/并行 workflow",
        "artifacts": "session state + artifact service；由 runner 配置存储"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "按 agent 配模型；Task API 显式委派；自动按任务选模型需自己实现。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 中 Workflow / Task API / human-in-the-loop 说明；未实跑。",
      "flow": [
        {
          "k": "输入",
          "t": "材料包",
          "s": "Workflow 入口",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "Task",
          "t": "检索/抽取任务",
          "s": "Task API 结构化委派",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "分支",
          "t": "方案与风险并行",
          "s": "fan-out / fan-in",
          "kind": "step",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "HITL 确认",
          "s": "工作流暂停",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "评审包",
          "s": "session artifacts",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v2.16.1",
          "url": "https://github.com/google/adk-python/tree/v2.16.1"
        },
        {
          "label": "README（Workflow / Task API）",
          "url": "https://github.com/google/adk-python/tree/v2.16.1#readme"
        },
        {
          "label": "官方文档",
          "url": "https://google.github.io/adk-docs/"
        }
      ],
      "trial": {
        "cmd": "python3 -m venv .venv && source .venv/bin/activate\npip install google-adk\nadk create patrol_agent\nadk web",
        "input": "在生成的 agent 中替换指令与 `sample/site-brief.md`",
        "action": "加一个 Task 委派给评审 agent，并开启 workflow retry",
        "pass": "开发 UI 显示委派链路；人为让评审 agent 失败一次后自动重试；审批前状态保留"
      },
      "caveat": "示例和文档偏 Gemini/Google Cloud；接本地模型需要额外适配。",
      "scores": {
        "business": 32,
        "collab": 24,
        "trace": 16.5,
        "maint": 8.5,
        "total": 81.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 10,
      "id": "pydantic-ai",
      "name": "PydanticAI",
      "repo": "pydantic/pydantic-ai",
      "url": "https://github.com/pydantic/pydantic-ai",
      "stars": 21696,
      "license": "MIT",
      "version": "v2.81.0",
      "commit": "1da26151f95ebe14b3f40b9f7220b1a67b328143",
      "pushed": "2026-12-14",
      "category": "编排与校验",
      "kicker": "结构先定",
      "summary": "先把方案字段定成 schema，模型输出不合格就重试。",
      "step": "类型化输出 · 校验 · 评测 · 持久化适配",
      "mechanism": "类型化 agent loop；Pydantic 校验结构化输出；工具调用；评测；可接 Temporal / DBOS 等持久化执行适配器；模型供应商可切换。",
      "borrow": "先写《方案评审包》schema：constraints、demand_type、risks、acceptance、open_questions；输出缺字段或类型不对就校验失败重试，不让残缺 JSON 流到下游；评测同时看内容和工具轨迹。",
      "run": {
        "client": "Python 应用",
        "inference": "模型字符串切换供应商（本地 OpenAI 兼容/远端）",
        "handoff": "子 agent / 委派工具；由应用编排",
        "artifacts": "应用数据库；持久化运行时用 Temporal / DBOS 存状态"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "每个 agent 指定模型；路由靠自己写条件；无内置网关。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 中结构化输出、评测、Temporal durable execution 示例；未实跑。",
      "flow": [
        {
          "k": "输入",
          "t": "现场资料",
          "s": "文本 / JSON",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "Agent",
          "t": "按 schema 抽取",
          "s": "Pydantic 模型",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "校验",
          "t": "失败 → 重试",
          "s": "缺字段/类型错拒绝",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "评审",
          "t": "子 agent 复核",
          "s": "风险与验收可测性",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "产物",
          "t": "通过校验的 JSON + MD",
          "s": "可进数据库",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v2.81.0",
          "url": "https://github.com/pydantic/pydantic-ai/tree/v2.81.0"
        },
        {
          "label": "Temporal 持久化文档",
          "url": "https://pydantic.dev/docs/ai/capabilities/durable_execution/temporal/"
        },
        {
          "label": "README（评测 / 工作区）",
          "url": "https://github.com/pydantic/pydantic-ai/tree/v2.81.0#readme"
        }
      ],
      "trial": {
        "cmd": "git clone --depth 1 --branch v2.81.0 https://github.com/pydantic/pydantic-ai.git\ncd pydantic-ai && pip install -e .\npython examples/pydantic_ai_examples/stream_markdown.py",
        "input": "`sample/site-brief.md` 作为提示材料（替换官方示例中的输入）",
        "action": "在官方示例中换成样本文本；再加一个 Pydantic 输出模型，让模型先输出缺字段 JSON 触发校验重试",
        "pass": "缺字段输出被校验拒绝并记录重试次数；最终 JSON 通过 schema；不完整结果不落终版"
      },
      "caveat": "只管 agent 层，不管界面、权限和长流程调度；持久化要另接 Temporal/DBOS。",
      "scores": {
        "business": 31,
        "collab": 24,
        "trace": 17,
        "maint": 9.0,
        "total": 81.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 11,
      "id": "litellm",
      "name": "LiteLLM",
      "repo": "BerriAI/litellm",
      "url": "https://github.com/BerriAI/litellm",
      "stars": 65113,
      "license": "MIT（企业目录单独授权）",
      "version": "v1.113.4",
      "commit": "2ac81c286ca6a8ef986edaa5c884654ad22a8ace",
      "pushed": "2026-12-14",
      "category": "模型网关",
      "kicker": "一个入口",
      "summary": "本地和远端模型都收在一个 OpenAI 兼容网关后面，统一回退和记账。",
      "step": "模型别名 · 回退 · 超时 · 成本",
      "mechanism": "OpenAI 兼容代理；Router 支持 fallback、retry、timeout、负载均衡；虚拟 key、预算、花费追踪；接 100+ 供应商（含 Ollama）；可用 Postgres 存配置与日志。",
      "borrow": "Agent 只认逻辑别名（`extract-local`、`review-remote`、`judge-remote`），不写死模型名；超时先重试再 fallback，每次路由记下模型、耗时、花费和项目 tag。",
      "run": {
        "client": "本地代理进程（Docker / pip / UI）",
        "inference": "转发到本地 Ollama 或远端模型 API",
        "handoff": "不负责 agent 交接；只做模型请求路由",
        "artifacts": "可选 Postgres 保存 key/花费/日志；请求日志可转 Langfuse 等"
      },
      "routing": [
        "按任务路由",
        "手动切换"
      ],
      "routing_note": "逻辑别名 + fallback 链实现按任务路由；也支持在调用时显式指定模型。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 与 Router 文档；未配置真实远端凭证，路由逻辑只做协议级检查。",
      "flow": [
        {
          "k": "调用",
          "t": "Agent 请求别名",
          "s": "review-remote",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "路由",
          "t": "Router 选主模型",
          "s": "按别名/权重",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "执行",
          "t": "本地或远端模型",
          "s": "超时/错误触发回退",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "记账",
          "t": "耗时 / token / 成本",
          "s": "按项目 tag",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "返回",
          "t": "统一响应格式",
          "s": "调用方无感",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v1.113.4",
          "url": "https://github.com/BerriAI/litellm/tree/v1.113.4"
        },
        {
          "label": "Router 文档",
          "url": "https://docs.litellm.ai/docs/routing"
        },
        {
          "label": "许可证文件",
          "url": "https://github.com/BerriAI/litellm/blob/2ac81c286ca6a8ef986edaa5c884654ad22a8ace/LICENSE"
        }
      ],
      "trial": {
        "cmd": "python3 -m venv .venv && source .venv/bin/activate\npip install 'litellm[proxy]'\nlitellm --config tests/litellm/config.yaml --port 4000",
        "input": "`tests/litellm/config.yaml`：`extract-local` 指向 Ollama，`review-remote` 指向你的远端凭证",
        "action": "请求 `extract-local`；人为把主模型超时阈值调到 1ms，观察 fallback 与日志",
        "pass": "`/v1/chat/completions` 返回 200；响应头/日志记录实际模型与耗时；回退不重复计费"
      },
      "caveat": "只解决模型路由，不解决任务分配、人工审批和产物版本；企业功能另授权。",
      "scores": {
        "business": 28,
        "collab": 30,
        "trace": 14,
        "maint": 8.5,
        "total": 80.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 12,
      "id": "openai-agents",
      "name": "OpenAI Agents SDK",
      "repo": "openai/openai-agents-python",
      "url": "https://github.com/openai/openai-agents-python",
      "stars": 31244,
      "license": "MIT",
      "version": "v0.27.0",
      "commit": "ec20b18556f6d02df91f24ba6441f263181905bb",
      "pushed": "2026-12-14",
      "category": "多智能体",
      "kicker": "交接原语",
      "summary": "handoff、guardrail、session、trace 四件事做得很干净。",
      "step": "handoff · guardrail · session · tracing",
      "mechanism": "Agent + 工具 + guardrails + handoffs；session 保存会话；human-in-the-loop；内置 tracing；支持 Responses/Chat Completions 与 100+ 模型；sandbox agent 可带容器工作区。",
      "borrow": "triage agent 只做分类和 handoff；方案 agent 与评审 agent 各自有 guardrail（例如拦截“100% 替代人工”这类无依据承诺）；一次运行一条 trace。",
      "run": {
        "client": "Python / TypeScript 应用",
        "inference": "默认 OpenAI；也可通过 Chat Completions 接兼容供应商（含 LiteLLM/Ollama）",
        "handoff": "handoffs 原语 / agents-as-tools",
        "artifacts": "session 存储 + 应用自己的产物目录；trace 默认上报 OpenAI，可自定义 processor"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "每个 Agent 可指定不同模型；handoff 由模型决定目标，或通过工具显式调用；无独立路由层。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 中 handoffs、guardrails、sessions、tracing、HITL 说明；未实跑。",
      "flow": [
        {
          "k": "输入",
          "t": "材料包",
          "s": "一次 run",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "Triage",
          "t": "分类并 handoff",
          "s": "抽取 / 评审分流",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "Guardrail",
          "t": "检查绝对化承诺",
          "s": "输入/输出护栏",
          "kind": "step",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "审批工具调用",
          "s": "human-in-the-loop",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "trace + 输出",
          "s": "可回放一次运行",
          "kind": "output",
          "where": "either"
        }
      ],
      "links": [
        {
          "label": "GitHub · v0.27.0",
          "url": "https://github.com/openai/openai-agents-python/tree/v0.27.0"
        },
        {
          "label": "Human-in-the-loop 文档",
          "url": "https://openai.github.io/openai-agents-python/human_in_the_loop/"
        },
        {
          "label": "Handoffs 文档",
          "url": "https://openai.github.io/openai-agents-python/handoffs/"
        }
      ],
      "trial": {
        "cmd": "git clone --depth 1 --branch v0.27.0 https://github.com/openai/openai-agents-python.git\ncd openai-agents-python && pip install -e .\npython examples/basic/hello_world.py",
        "input": "`sample/site-brief.md`；模型指向本地兼容端点或远端",
        "action": "Triage → handoff 到抽取/评审 agent；加一个输出 guardrail",
        "pass": "trace 显示完整 handoff 链；含“100%”无依据承诺的输出被 guardrail 拦截；拒绝后原稿保留"
      },
      "caveat": "默认 trace 上报 OpenAI；涉及客户脱敏资料时要关闭或换自定义 processor。",
      "scores": {
        "business": 31,
        "collab": 25,
        "trace": 15.5,
        "maint": 9.0,
        "total": 80.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 13,
      "id": "langfuse",
      "name": "Langfuse",
      "repo": "langfuse/langfuse",
      "url": "https://github.com/langfuse/langfuse",
      "stars": 38599,
      "license": "MIT 核心 + ee/ 企业目录",
      "version": "v4.98.0",
      "commit": "bc23fc345b8189994d068c9421497672fb06a07c",
      "pushed": "2026-12-14",
      "category": "追踪评估",
      "kicker": "证据回放",
      "summary": "把模型调用、人工修改和评分放成同一条可回看的证据链。",
      "step": "trace · 数据集 · 人工标注队列 · 成本",
      "mechanism": "traces / sessions；prompt 管理；评测；数据集；人工标注队列（annotation queue）；自托管由 Postgres + ClickHouse + 对象存储组成。",
      "borrow": "每次方案生成一条 trace；被人工退回或低分的 run 自动进标注队列；标注后进数据集做回归；看板上能按项目看模型、耗时、成本和修改差异。",
      "run": {
        "client": "自托管 Web 或云控制台",
        "inference": "不推理，只接收被观测应用的 trace",
        "handoff": "不负责交接",
        "artifacts": "Postgres + ClickHouse + S3/Blob；记录 prompt、输出、分数、标注"
      },
      "routing": [
        "手动切换"
      ],
      "routing_note": "不参与模型路由；仅观察其他框架的路由结果。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 与许可证分界；未本地部署。",
      "flow": [
        {
          "k": "调用",
          "t": "工作流上报 trace",
          "s": "模型、耗时、成本",
          "kind": "input",
          "where": "either"
        },
        {
          "k": "筛查",
          "t": "低分 / 被拒 run",
          "s": "自动进队列",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "人工",
          "t": "标注与修改理由",
          "s": "评分 + 失败模式",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "数据",
          "t": "沉淀进 dataset",
          "s": "脱敏样本集",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "回归",
          "t": "版本对比",
          "s": "改提示/换模型前后",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v4.98.0",
          "url": "https://github.com/langfuse/langfuse/tree/v4.98.0"
        },
        {
          "label": "标注队列文档",
          "url": "https://langfuse.com/docs/evaluation/evaluation-methods/annotation-queues"
        },
        {
          "label": "自托管文档",
          "url": "https://langfuse.com/self-hosting"
        }
      ],
      "trial": {
        "cmd": "git clone --depth 1 --branch v4.98.0 https://github.com/langfuse/langfuse.git\ncd langfuse && docker compose up -d\n# 打开 http://localhost:3000，创建 project key 后接到 LangGraph/LiteLLM",
        "input": "把 LangGraph 测试的 trace 或 `runs/langgraph/*.json` 转成一次 trace 导入",
        "action": "给被拒方案建一条标注任务，评分后加入 dataset",
        "pass": "trace 里能看到节点耗时和模型；标注结果写入 dataset；重新跑一版能并排比较"
      },
      "caveat": "自托管组件多（Postgres + ClickHouse + Redis + S3），轻量使用先上云或用评估框架替代。",
      "scores": {
        "business": 31,
        "collab": 22,
        "trace": 19,
        "maint": 8.5,
        "total": 80.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 14,
      "id": "vibe-kanban",
      "name": "Vibe Kanban",
      "repo": "BloopAI/vibe-kanban",
      "url": "https://github.com/BloopAI/vibe-kanban",
      "stars": 28993,
      "license": "Apache-2.0",
      "version": "v0.1.48.1796459290",
      "commit": "09576b3e6589abe3ee11d090fc1abd506bc39272",
      "pushed": "2026-12-05",
      "category": "多智能体任务台",
      "kicker": "看板调度",
      "summary": "看板分配任务，多个编码 Agent 各在独立 worktree 里跑，再到 Review 列审。",
      "step": "任务看板 · 多 Agent · 独立 worktree · 审查",
      "mechanism": "任务看板；可同时驱动 Claude Code、Codex、Gemini 等编码 Agent；每个任务一个 git worktree；带执行日志、审查、合并和重试。",
      "borrow": "任务卡固定状态：To Do → In Progress → In Review → Done；一个任务一个隔离工作区；退回修改回到同一张卡，保留原日志，不新建任务。",
      "run": {
        "client": "桌面应用 / 本地 Web；也可自托管 Cloud",
        "inference": "由被调用的编码 Agent CLI 决定（各自账号或自定义端点）",
        "handoff": "人工把任务卡分给某个 Agent；Review 列由人审查；无自动交接协议",
        "artifacts": "每任务独立 git worktree + 本地 SQLite；日志挂在任务卡上"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "每个任务手动选 Agent；并行跑多个 Agent，但不是自动任务路由。",
      "evidence": "官方演示可见",
      "evidence_note": "已核对 README、自托管说明与仓库内看板截图；未运行。",
      "shot": {
        "src": "assets/img/vibe-kanban.jpg",
        "alt": "Vibe Kanban 看板：To Do、In Progress、In Review、Done 四列，审查列有任务卡",
        "credit": "仓库文档截图 `docs/images/cloud/project-kanban-board.png`，v0.1.48；截图展示的是云端项目看板。",
        "kind": "官方界面截图"
      },
      "flow": [
        {
          "k": "建卡",
          "t": "To Do 任务卡",
          "s": "输入 + 通过条件",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "分派",
          "t": "选 Agent 开始",
          "s": "独立 worktree",
          "kind": "step",
          "where": "either"
        },
        {
          "k": "执行",
          "t": "In Progress + 日志",
          "s": "命令、文件、diff",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "审查",
          "t": "In Review",
          "s": "人工看 diff / 日志",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "归档",
          "t": "Done 或退回同卡",
          "s": "合并 / 重跑",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v0.1.48",
          "url": "https://github.com/BloopAI/vibe-kanban/tree/v0.1.48.1796459290"
        },
        {
          "label": "看板截图原文件",
          "url": "https://github.com/BloopAI/vibe-kanban/blob/09576b3e6589abe3ee11d090fc1abd506bc39272/docs/images/cloud/project-kanban-board.png"
        },
        {
          "label": "自托管文档",
          "url": "https://vibekanban.com/docs/self-hosting/deploy-docker"
        }
      ],
      "trial": {
        "cmd": "npx vibe-kanban@latest\n# 打开本地界面，新建项目并指向一个只放 sample 文件的 git 仓库",
        "input": "`sample/site-brief.md` 作为任务描述和附件",
        "action": "把同一任务分别交给两个 Agent；审查后退回其中一个",
        "pass": "每张卡有独立 worktree 与日志；退回后在同一张卡保留 v1 diff；Done 前主线未被改动"
      },
      "caveat": "为编码任务设计，不是方案文档工作台；借它的看板状态与隔离方式。",
      "scores": {
        "business": 30,
        "collab": 24,
        "trace": 17,
        "maint": 8.5,
        "total": 79.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 15,
      "id": "open-webui",
      "name": "Open WebUI",
      "repo": "open-webui/open-webui",
      "url": "https://github.com/open-webui/open-webui",
      "stars": 161072,
      "license": "Open WebUI License（含品牌限制）",
      "version": "v0.14.0",
      "commit": "f8e9e6cef585b4bb83029d717ac4bef47ddb2a28",
      "pushed": "2026-12-14",
      "category": "本地客户端",
      "kicker": "本地优先",
      "summary": "一个自托管聊天入口，本地 Ollama 与远端模型并排选，挂知识库和工具。",
      "step": "本地模型 · 远端模型 · 知识库 · Pipelines",
      "mechanism": "自托管 Web UI；接 Ollama 与 OpenAI 兼容接口；多模型切换；知识库 RAG；Tools / Functions / Pipelines；权限与离线使用。",
      "borrow": "客户原始资料只在本地界面和本地模型里流转；把“脱敏”“字段校验”做成 Pipeline 前置/后置；模型选择器按“抽取 / 写作 / 评审”分组，而不是按厂商列。",
      "run": {
        "client": "浏览器访问本地服务（Docker / pip）",
        "inference": "Ollama 本地或已配置的远端 API",
        "handoff": "无原生多 Agent 编排；可通过 Pipelines / Tools 扩展",
        "artifacts": "本地 SQLite/Postgres + 上传目录；聊天记录可导出"
      },
      "routing": [
        "手动切换"
      ],
      "routing_note": "模型选择器手动切换；按任务自动路由需写 Pipeline。",
      "evidence": "官方演示可见",
      "evidence_note": "已核对 README 与官方 Demo 引用；未本地起服务。",
      "flow": [
        {
          "k": "上传",
          "t": "现场资料",
          "s": "留在本地目录",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "选择",
          "t": "模型 / 知识库",
          "s": "本地抽取或远端评审",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "对话",
          "t": "生成方案草稿",
          "s": "可调 Tools",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "校验",
          "t": "Pipeline 后处理",
          "s": "schema/敏感词检查",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "复制 / 导出 / 存档",
          "s": "挂回项目",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v0.14.0",
          "url": "https://github.com/open-webui/open-webui/tree/v0.14.0"
        },
        {
          "label": "官方文档",
          "url": "https://docs.openwebui.com/"
        },
        {
          "label": "许可证文件",
          "url": "https://github.com/open-webui/open-webui/blob/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28/LICENSE"
        }
      ],
      "trial": {
        "cmd": "docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main\n# 打开 http://localhost:3000",
        "input": "上传 `sample/site-brief.md` 到知识库；模型指向 Ollama qwen2.5-coder:7b",
        "action": "分别用本地模型和远端模型生成同一份约束清单",
        "pass": "两次输出都在对话历史；知识库引用可点开；本地模式下断开外网仍能生成"
      },
      "caveat": "适合人机对话，不提供强制的审批门、版本化和自动恢复；需要自己补流程。",
      "scores": {
        "business": 30,
        "collab": 28,
        "trace": 12,
        "maint": 7.0,
        "total": 77.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 16,
      "id": "librechat",
      "name": "LibreChat",
      "repo": "LibreChat-AI/LibreChat",
      "url": "https://github.com/LibreChat-AI/LibreChat",
      "stars": 48213,
      "license": "MIT",
      "version": "main（无 latest release）",
      "commit": "e431522b4d414f09855f7e915a8396336e574f6f",
      "pushed": "2026-12-14",
      "category": "本地客户端",
      "kicker": "多模型工作区",
      "summary": "多供应商聊天 + Agents + MCP 工具，适合做个人方案工作台。",
      "step": "多模型 · Preset · Agents · MCP",
      "mechanism": "多供应商聊天界面；Preset 保存模型与参数；Agents 可挂工具与 MCP；代码解释器；Artifacts；对话搜索；自托管与权限。",
      "borrow": "一个客户或场景一个 Preset（模型 + 系统提示 + 工具权限）；把“看现场记录”到“出评审包”的对话集中在一个项目里，便于搜索和交接。",
      "run": {
        "client": "自托管 Web（Docker）",
        "inference": "配置各家 API key 或本地 OpenAI 兼容端点",
        "handoff": "Agents 工具调用；多 Agent 自动交接未核验",
        "artifacts": "MongoDB + Meilisearch + 文件存储"
      },
      "routing": [
        "手动切换"
      ],
      "routing_note": "对话内手动切模型 / Preset；无内置任务路由。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 中多供应商、Agents、MCP、Artifacts 说明；未本地部署。",
      "flow": [
        {
          "k": "配置",
          "t": "Provider + Preset",
          "s": "模型、提示、工具",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "对话",
          "t": "上传资料并提问",
          "s": "可调 MCP 工具",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "工具",
          "t": "计算 / 检索 / 文件",
          "s": "结果回填",
          "kind": "step",
          "where": "either"
        },
        {
          "k": "人工",
          "t": "审阅并改稿",
          "s": "保留修改痕迹",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "Artifact / 导出",
          "s": "归档到项目",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · 2026-12-15 快照",
          "url": "https://github.com/LibreChat-AI/LibreChat/tree/e431522b4d414f09855f7e915a8396336e574f6f"
        },
        {
          "label": "官方文档",
          "url": "https://www.librechat.ai/docs"
        },
        {
          "label": "README（Agents / MCP）",
          "url": "https://github.com/LibreChat-AI/LibreChat/tree/e431522b4d414f09855f7e915a8396336e574f6f#readme"
        }
      ],
      "trial": {
        "cmd": "git clone --depth 1 https://github.com/LibreChat-AI/LibreChat.git\ncd LibreChat && cp .env.example .env && docker compose up -d",
        "input": "配置一个本地 Ollama 端点与一个远端端点；上传 `sample/site-brief.md`",
        "action": "建 Preset 对比两个模型；用 Agents 加一个字段检查工具",
        "pass": "同一对话可切换模型并保留上下文；Preset 可复用；导出文件包含工具调用记录"
      },
      "caveat": "偏通用聊天；没有强约束的评审状态机，需靠使用规范补。",
      "scores": {
        "business": 29,
        "collab": 27,
        "trace": 13,
        "maint": 8.0,
        "total": 77.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 17,
      "id": "langflow",
      "name": "Langflow",
      "repo": "langflow-ai/langflow",
      "url": "https://github.com/langflow-ai/langflow",
      "stars": 157279,
      "license": "MIT",
      "version": "v1.14.0",
      "commit": "cd11f71272941a78ba40f7139026988d90a47eaf",
      "pushed": "2026-12-14",
      "category": "业务工作流",
      "kicker": "拖拽原型",
      "summary": "拖组件搭多智能体流程，在 Playground 里边跑边看中间输出。",
      "step": "可视化编排 · 组件 · MCP · Playground",
      "mechanism": "可视化 Flow 编辑器；组件（输入、模型、Agent、工具、逻辑）；MCP 支持；Playground 调试；可发布为 API；自托管。",
      "borrow": "先用图把“资料 → 抽取 → 方案 → 评审 → 人工”的路径跑通，再决定哪些节点值得代码化；flow JSON 进 git，改动可对比。",
      "run": {
        "client": "本地 Web UI（Docker / pip）",
        "inference": "组件内配置模型供应商，本地/远端均可",
        "handoff": "Flow 组件连线与 agent 组件",
        "artifacts": "Flow 定义、运行记录、数据库；可导出 JSON"
      },
      "routing": [
        "手动切换",
        "多智能体协作"
      ],
      "routing_note": "每个模型组件单独配置；无自动路由。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 与文档入口；未实跑。",
      "flow": [
        {
          "k": "输入",
          "t": "文件 / 文本",
          "s": "Chat Input",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "抽取",
          "t": "模型组件",
          "s": "本地或远端",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "评审",
          "t": "Agent 组件",
          "s": "风险清单",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "检查",
          "t": "Playground",
          "s": "点开每个节点输出",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "产物",
          "t": "Flow JSON + API",
          "s": "版本化与集成",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v1.14.0",
          "url": "https://github.com/langflow-ai/langflow/tree/v1.14.0"
        },
        {
          "label": "官方文档",
          "url": "https://docs.langflow.org/"
        },
        {
          "label": "README",
          "url": "https://github.com/langflow-ai/langflow/tree/v1.14.0#readme"
        }
      ],
      "trial": {
        "cmd": "pip install langflow\nlangflow run\n# 打开 http://localhost:7860，新建 Flow",
        "input": "`sample/site-brief.md`",
        "action": "搭抽取 → 评审 → 人工确认，在 Playground 跑一遍",
        "pass": "每个节点可单独查看输出；改一个提示后重跑只重算受影响节点（或整图重跑有记录）；flow JSON 可进 git"
      },
      "caveat": "原型快，但复杂错误处理、版本迁移和权限控制弱于代码框架；不要把它直接当生产状态机。",
      "scores": {
        "business": 31,
        "collab": 24,
        "trace": 13,
        "maint": 8.0,
        "total": 76.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 18,
      "id": "temporal",
      "name": "Temporal",
      "repo": "temporalio/temporal",
      "url": "https://github.com/temporalio/temporal",
      "stars": 25068,
      "license": "MIT",
      "version": "v1.32.3",
      "commit": "49b7ae56ed804912cf46c0da0332d4310150ad92",
      "pushed": "2026-12-14",
      "category": "持久化执行",
      "kicker": "不丢任务",
      "summary": "专门解决长流程超时、重试、恢复和“不重复执行”的持久化引擎。",
      "step": "事件历史 · Activity 重试 · Signal · 幂等",
      "mechanism": "持久化工作流执行；事件历史可重放；Activity 有超时与重试策略；Signal/Query 与定时器；工作流版本控制。",
      "borrow": "长流程不要放内存：每次模型调用是一个 Activity，单独设超时/重试；人工审批用 Signal；workflow id = 项目号；副作用写库前查幂等键。",
      "run": {
        "client": "本地 Worker 进程 + Temporal Server（Dev Server / Docker）",
        "inference": "不直接调模型；由 Activity 里的代码调用本地/远端模型",
        "handoff": "Activity、子工作流；人工输入用 Signal",
        "artifacts": "Temporal 持久化存储（Postgres/MySQL/Cassandra）+ 你自己的产物库；事件历史保留全过程"
      },
      "routing": [
        "手动切换"
      ],
      "routing_note": "不负责模型路由；可在 Activity 里按配置选模型。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 与核心概念；未跑 Server。",
      "flow": [
        {
          "k": "开始",
          "t": "Workflow 启动",
          "s": "workflow_id = 项目号",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "Activity",
          "t": "调模型（含超时）",
          "s": "重试策略独立",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "等待",
          "t": "Signal 等人工审批",
          "s": "不占内存，不轮询",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "继续",
          "t": "写产物前查幂等键",
          "s": "重复请求直接返回旧结果",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "历史",
          "t": "事件日志可重放",
          "s": "故障恢复不重跑已完成步",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v1.32.3",
          "url": "https://github.com/temporalio/temporal/tree/v1.32.3"
        },
        {
          "label": "Durable execution 文档",
          "url": "https://docs.temporal.io/encyclopedia/durable-execution"
        },
        {
          "label": "README",
          "url": "https://github.com/temporalio/temporal/tree/v1.32.3#readme"
        }
      ],
      "trial": {
        "cmd": "brew install temporal\ntemporal server start-dev\n# 另开终端，按官方 Python/TS 示例启动 Worker",
        "input": "`sample/site-brief.md`；Activity 用假模型（延时 2s）先验证超时",
        "action": "把 Activity 超时设 1s 观察重试；再用 Signal 提交人工退回",
        "pass": "UI 事件历史可见每次重试；已完成 Activity 不重跑；同一 workflow_id 不产生第二份终版"
      },
      "caveat": "基础设施重、需要写 Worker 代码；团队 &lt; 5 人、流程 &lt; 10 步时属于过度设计。",
      "scores": {
        "business": 25,
        "collab": 22,
        "trace": 20,
        "maint": 9.0,
        "total": 76.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 19,
      "id": "promptfoo",
      "name": "Promptfoo",
      "repo": "promptfoo/promptfoo",
      "url": "https://github.com/promptfoo/promptfoo",
      "stars": 28392,
      "license": "MIT",
      "version": "0.128.0",
      "commit": "0476547ab3d6172028fdd5c88706547ac96b69f4",
      "pushed": "2026-12-14",
      "category": "追踪评估",
      "kicker": "先写判卷规则",
      "summary": "把“好方案”写成断言，本地/远端模型跑同一套题，失败案例直接看。",
      "step": "评测集 · 断言 · 多模型对比 · 红队",
      "mechanism": "YAML 评测配置；多种 provider（含 Ollama/OpenAI 兼容）；断言（包含、JavaScript、LLM rubric）；数据集；红队测试；CI 集成；Web 查看器。",
      "borrow": "拿 20–30 份脱敏现场资料做黄金集；断言写死底线：必须列出 5 类风险、验收指标要有样本量和起止点、不得编造数字；同一套题比较本地与远端模型。",
      "run": {
        "client": "本地 CLI + Web 查看器；可进 CI",
        "inference": "由配置的 provider 决定：本地 Ollama 或远端模型",
        "handoff": "不负责交接",
        "artifacts": "本地 `promptfooconfig.yaml`、测试集、结果 JSON/HTML"
      },
      "routing": [
        "手动切换",
        "按任务路由"
      ],
      "routing_note": "在配置里为不同测试/场景指定不同 provider；不是运行时任务路由器。",
      "evidence": "源码或文档可见",
      "evidence_note": "已核对 README 与评测配置文档；未跑评测。",
      "flow": [
        {
          "k": "题库",
          "t": "脱敏样本 + 断言",
          "s": "YAML 配置",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "跑批",
          "t": "本地 / 远端模型",
          "s": "同一输入分别生成",
          "kind": "agent",
          "where": "either"
        },
        {
          "k": "判定",
          "t": "规则 + LLM rubric",
          "s": "缺项、幻觉、格式",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "人工",
          "t": "只看失败样例",
          "s": "归类失效模式",
          "kind": "human",
          "where": "local"
        },
        {
          "k": "回归",
          "t": "改提示 / 换模型复跑",
          "s": "结果表对比",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · 0.128.0",
          "url": "https://github.com/promptfoo/promptfoo/tree/0.128.0"
        },
        {
          "label": "配置文档",
          "url": "https://www.promptfoo.dev/docs/configuration/guide/"
        },
        {
          "label": "README",
          "url": "https://github.com/promptfoo/promptfoo/tree/0.128.0#readme"
        }
      ],
      "trial": {
        "cmd": "npx promptfoo@0.128.0 eval -c tests/promptfoo/promptfooconfig.yaml\nnpx promptfoo@0.128.0 view",
        "input": "`tests/promptfoo/promptfooconfig.yaml` 内置 1 条底线用例（可复制成 5 条）",
        "action": "对本地 Ollama 与远端模型各跑一遍，打开失败样例",
        "pass": "至少 4 条断言可执行；结果表能看到每个用例通过/失败和原因；失败样例包含原始输出"
      },
      "caveat": "评测集质量决定结论；断言太容易全过、太难全挂，需要先人工标 5–10 条校准。",
      "scores": {
        "business": 28,
        "collab": 24,
        "trace": 14,
        "maint": 9.0,
        "total": 75.0
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    },
    {
      "rank": 20,
      "id": "ollama",
      "name": "Ollama",
      "repo": "ollama/ollama",
      "url": "https://github.com/ollama/ollama",
      "stars": 190235,
      "license": "MIT",
      "version": "v0.40.22",
      "commit": "49c304e6be2147c017e0e392277e0128dec47355",
      "pushed": "2026-12-14",
      "category": "本地推理",
      "kicker": "资料不出门",
      "summary": "把脱敏前的现场资料锁在本机，用本地模型做抽取、分类和初稿。",
      "step": "本地模型运行时 · OpenAI 兼容 API · 离线",
      "mechanism": "本地模型运行时；REST API 与 OpenAI 兼容端点；模型拉取与常驻；并发、上下文长度等运行参数；支持工具/结构化输出（随模型与版本）。",
      "borrow": "原始资料只进本地模型；小模型做抽取和分类，远端模型只接收脱敏后的结构化摘要；通过 LiteLLM 暴露统一别名，工作流不感知底层是本地还是远端。",
      "run": {
        "client": "本地 CLI / HTTP API（默认 11434）",
        "inference": "本机 CPU / GPU",
        "handoff": "不负责交接",
        "artifacts": "本地模型目录与调用结果；不自动上传"
      },
      "routing": [
        "手动切换"
      ],
      "routing_note": "按请求指定模型；自动路由需外层网关或代码。",
      "evidence": "实测通过",
      "evidence_note": "本机 Ollama 0.40.22 运行 qwen2.5-coder:7b，完成单模型基线与 LangGraph 本地抽取（约 20 tok/s）；qwen3:4b 思考模式输出不稳定，未用于正式试跑。耗时见 docs/test-report.md。",
      "flow": [
        {
          "k": "启动",
          "t": "ollama serve",
          "s": "本地 11434",
          "kind": "input",
          "where": "local"
        },
        {
          "k": "加载",
          "t": "qwen2.5-coder:7b",
          "s": "常驻内存",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "调用",
          "t": "抽取 / 分类",
          "s": "OpenAI 兼容端点",
          "kind": "agent",
          "where": "local"
        },
        {
          "k": "校验",
          "t": "字段与引用检查",
          "s": "脚本兜底",
          "kind": "step",
          "where": "local"
        },
        {
          "k": "回传",
          "t": "只把脱敏摘要给远端",
          "s": "原文不出本机",
          "kind": "output",
          "where": "local"
        }
      ],
      "links": [
        {
          "label": "GitHub · v0.40.22",
          "url": "https://github.com/ollama/ollama/tree/v0.40.22"
        },
        {
          "label": "API 文档",
          "url": "https://github.com/ollama/ollama/blob/main/docs/api.md"
        },
        {
          "label": "OpenAI 兼容说明",
          "url": "https://docs.ollama.com/api/openai-compatibility"
        }
      ],
      "trial": {
        "cmd": "ollama serve\nollama pull qwen2.5-coder:7b\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H 'Content-Type: application/json' \\\n  -d @tests/ollama/request.json",
        "input": "`tests/ollama/request.json` 内是 `sample/site-brief.md` 的脱敏文本",
        "action": "让 qwen2.5-coder:7b 抽取约束清单；断网重复一次",
        "pass": "返回结构化清单且含至少 3 条出处；断网时仍成功；记录首 token 与总耗时"
      },
      "caveat": "本地 4B 模型会漏项、格式不稳；必须加 schema 校验、重试和人工复核，不能直接给客户。",
      "scores": {
        "business": 24,
        "collab": 29,
        "trace": 8,
        "maint": 9.5,
        "total": 70.5
      },
      "scores_note": "业务适配 40 / 本地与远程协同 30 / 运行追踪与恢复 20 / 维护与许可 10；满分 100。"
    }
  ]
};
