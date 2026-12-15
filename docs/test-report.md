# 本地试跑报告：Archon / LangGraph / Dify

> 执行日期：2026-12-15（Asia/Shanghai）　样本：`sample/site-brief.md`（脱敏）
> 原则：只写实际跑过的；没跑通的写“未验证/受限”和复现步骤，不用截图代替运行。

## 1. 环境与边界

| 项 | 实际值 |
|---|---|
| 机器 | macOS arm64（Darwin 25.5.0） |
| Python / Node | 3.14.7 / v22.12.0 |
| 本地推理 | Ollama 0.40.22，`qwen2.5-coder:7b`（约 20 tok/s）；另有 `qwen3:4b`（思考模式输出不稳定，未用于正式试跑） |
| LangGraph | 1.3.3（`tests/.venv`，含 `langgraph-checkpoint-sqlite`） |
| Archon | v0.19.0（官方 arm64 二进制，装在临时目录；未改全局 PATH） |
| Dify | 1.21.0 源码/文档已核对；**服务未拉起** |
| 远端模型 | **未验证**：本机没有配置任何远端模型 API 凭证 |
| “人工审批” | 由测试脚本模拟审批决定与修改文本，**不是真人**；耗时中的“人工时间”未计入 |

统一样题：客户希望在 80 万预算、30 天内，用机器人做机加车间夜间巡检与越界告警，并提到“100% 替代夜班保安”。材料里包含口径冲突、网络盲区、3 cm 门槛、切削液、无接口文档、无安全评估等约束。

---

## 2. 结果总表

| 项目 | 路径 | 实际模型 | 结果 | 耗时 | 关键验证 |
|---|---|---|---|---|---|
| LangGraph | 单模型基线 | qwen2.5-coder:7b | 生成 1 份 Markdown 评审包（2070 字符） | 65.28s（1277 tokens） | 有约束/风险/验收/追问章节；但无流程状态、无出处校验、无人工门 |
| LangGraph | normal | 抽取+评审均为 qwen2.5-coder:7b | 批准 v1，导出 Markdown+JSON | 59.13s 到人工门 | 每节点 checkpoint；人工改 1 处生效；重复导出被幂等键拦截 |
| LangGraph | timeout | 抽取 qwen2.5-coder:7b；评审两次真实超时(0.05s)后规则备份 | 批准 v1，标记 fallback | 26.43s 到人工门 | extract 只跑 1 次；2 次超时 + 1 次回退；fallback 对审批人可见；重复导出被拦截 |
| LangGraph | reject | 抽取+评审 qwen2.5-coder:7b；repair 为脚本 | 退回 v1 → 补证 v2 → 批准 v2 | 59.30s 到首个人工门 | v1 文件哈希不变；extract/review 只跑 1 次；human_gate 2 次；终版只有 v2 |
| Archon | approve | 无模型（bash + wait） | 暂停 → 批准 → 导出 v1 | 约 3s 完成恢复；check 35ms | 恢复后 `check` 被跳过（`prior_success`）；产物落盘 |
| Archon | reject（干净目录） | 无模型（bash + wait） | 暂停 → 退回 → 取消，不导出 | 约 2s | `export` 被条件跳过；`final/` 未创建；v1 哈希与输入一致 |
| Dify | — | — | **实测受限** | — | 无可用 Docker daemon，服务未启动；见第 6 节复现步骤 |

---

## 3. LangGraph 详细结果

### 3.1 单模型基线

命令：
```bash
tests/.venv/bin/python tests/langgraph/run_demo.py --mode baseline
```

- 模型：`qwen2.5-coder:7b`，1277 completion tokens，65.28s，20.7 tok/s。
- 产物：`runs/langgraph/baseline_qwen25coder7b.md`。
- 观察：结构完整，约束列了 8 条并带出处，但把“不能影响白天生产”等归为偏好；把“100% 替代夜班保安”归为方案诉求，未识别它是需要拆解的愿望；“可行性结论”只给原则性边界。没有冲突清单，没有把验收写成可测量协议。**一次生成不等于可交付**，这也解释了为什么需要后面的抽取/评审/人工门。

### 3.2 normal：抽取 → 评审 → 人工批准 → 导出

命令：
```bash
tests/.venv/bin/python tests/langgraph/run_demo.py --mode normal
```

| 指标 | 值 |
|---|---|
| 首次到达人工中断 | 59.13s |
| 抽取调用 | 26.39s，523 tokens，19.9 tok/s |
| 评审调用 | 32.73s，649 tokens，19.9 tok/s |
| 节点执行次数 | intake 1 / extract 1 / review 1 / human_gate 1 / export 1 |
| 人工修改 | 1 处：把“不以 100% 替代为验收目标……”补成“先完成 5 个夜班巡更工时测量（22:00–05:00，含叉车混行时段）再评估替代比例” |
| 重复导出 | 第二次调用 `write_final_idempotent` 返回 `idempotency_hit=true, written=false` |
| 产物 | `runs/langgraph/artifacts/normal/` 下 11 个文件 |

**质量发现（重要）**：7B 模型的红队评审输出偏泛——把“无出处数字 / 忽略硬约束 / 无法验收”逐条复述成通用待办，verdict 为 `no-go`，且没有具体指出“100% 替代”“30 天 vs 安全评估”的冲突。人工审批覆盖了它并批准为“有条件接”。结论：**7B 模型可用于受 schema 约束的抽取，不适合独立承担红队评审**；评审应使用更强模型（需远端凭证）或规则备份 + 人。

### 3.3 timeout：远端评审超时 → 重试 1 次 → 回退

命令：
```bash
tests/.venv/bin/python tests/langgraph/run_demo.py --mode timeout
```

| 指标 | 值 |
|---|---|
| 首次到达人工中断 | 26.43s（抽取 26.31s；评审超时耗时忽略不计） |
| 主评审尝试 | 2 次，均 `TimeoutError`，各 0.05s（超时阈值故意设为 0.05s 以真实触发） |
| 回退 | `rule-based-backup`，0.00s；6 条具体发现（含 100% 替代、工期/安全评估冲突、预算边界、接口文档、告警时延验收、门槛/油渍/Wi-Fi） |
| 节点执行次数 | intake 1 / extract 1 / review 1 / human_gate 1 / export 1 |
| 关键检查 | `extract_ran_once=true`；`fallback_visible_to_human=true`；`duplicate_export_blocked=true` |
| 产物 | `runs/langgraph/artifacts/timeout/`，`review.v1.json` 记录 fallback 来源，`final/proposal.v1.json` 标记 `fallback_used=true` |

说明：这是“超时协议”的真实触发（本地连接两次超时），但回退目标是规则脚本，不是第二个远端模型；**远端→远端 fallback 未验证**。

### 3.4 reject：人工退回 → 保留 v1 → 补证 v2 → 批准

命令：
```bash
tests/.venv/bin/python tests/langgraph/run_demo.py --mode reject
```

- 脚本模拟的退回理由：“把‘100% 替代夜班保安’写成结论，缺夜班保安 2 人的工时测量与成本依据；30 天工期未扣安全评估与接口清单。”
- 节点执行次数：intake 1 / extract 1 / review 1 / human_gate 2 / repair 1 / export 1。
- 检查全部为 true：
  - `v1_untouched_after_reject`：v1 四个文件哈希与退回前一致；
  - `v1_final_absent_before_v2_approval`：v2 批准前没有终版；
  - `v1_still_untouched_after_v2_final`：v2 导出后 v1 仍不变；
  - `final_v1_absent=true`，`final_v2_exists=true`；
  - 重复导出 v2 返回 `idempotency_hit=true`。
- 注意：`repair` 是确定性的补证脚本（只改受影响段落、生成清单），不调用模型；**退回后“只重跑受影响模型节点”没有用真实模型验证**，验证的是状态路由与产物隔离。

### 3.5 产物索引

- `runs/langgraph/run_log.json`：汇总。
- `runs/langgraph/mode_{normal,timeout,reject}.json`：每次运行的节点次数、模型调用、耗时、检查结果。
- `runs/langgraph/artifacts/normal/final/proposal.v1.md` 与 `.json`
- `runs/langgraph/artifacts/timeout/final/proposal.v1.md`、`review.v1.json`（含回退）
- `runs/langgraph/artifacts/reject/proposal.draft.v1.md`、`approval.v1.rejected.json`、`repair.tasks.md`、`proposal.draft.v2.md`、`final/proposal.v2.md`
- `runs/langgraph/baseline_qwen25coder7b.md`

---

## 4. Archon 详细结果

安装与工作流：
- 安装：官方脚本 + `VERSION=v0.19.0` 到临时目录（未配置 Provider）。
- 工作流：`tests/archon/demo-repo/.archon/workflows/patrol-review.yaml`
  - `check`：bash 校验样本，写 `input.sha256`，复制 v1 草稿；
  - `review`：`wait` 表单（approve/reject）；
  - `export`：批准后写终版（带幂等检查）；`stop`：退回后取消。

| 测试 | Run ID | 观察 | 证据 |
|---|---|---|---|
| 批准 | `22536040-8583-481b-a2f2-c6376a0a5c72` | 暂停 → 批准；日志显示 `[check] Skipped (prior_success)`；`export` 完成；状态 completed | `tests/archon/evidence/approve_22536040.jsonl` |
| 首次退回（目录已有旧终版，仅辅助） | `1852408b-2e60-44c7-975e-0e7baa5d2b2c` | `export` 被条件跳过；`stop` 取消；状态 cancelled | `tests/archon/evidence/reject_first_1852408b.jsonl` |
| 干净退回 | `fc20dacf-34e2-4d8a-85e1-1e829dae8f7b` | 先把 `final/` 移走；退回后 `final/` 不存在；v1 哈希仍为 `fae5d443…d03` | `tests/archon/evidence/reject_clean_fc20dacf.jsonl` |

**未验证**：含 AI Agent 的 YAML 工作流（需要 Provider，本机未配置）、Web 控制台界面、Archon 内的超时/回退（本测试由外层控制，不是 Archon 内置能力验证）。

---

## 5. Dify：为什么是“实测受限”

尝试记录：
- `colima start --profile plane` → `template "default.yaml" not found` / `lima compatibility error`，退出 1。
- `/Applications/Docker.app` 不存在；`/Users/mac/.docker/run/docker.sock` 无 daemon 响应。
- 因此未能执行 `docker compose up -d`，也无法打开 `http://localhost/install`。

已完成：核对 v1.21.0 README、Human Input 节点源码（`api/core/workflow/human_input_forms.py`、`nodes/human_input/pause_reason.py`）与自托管文档。**未验证**：Human Input 暂停/恢复的真实表单、模型供应商配置、运行日志、资源占用。

复现步骤：
```bash
git clone --depth 1 --branch 1.21.0 https://github.com/langgenius/dify.git
cd dify/docker && cp .env.example .env
docker compose up -d
docker compose ps          # 等所有服务 healthy
# 打开 http://localhost/install 初始化；导入 sample/site-brief.md；
# 建 5 节点工作流：知识检索 → LLM → Human Input → 条件分支（通过导出 / 退回重写）
```
通过条件：运行到 Human Input 时状态为“等待”；提交表单后继续；运行日志能看到每个节点输入输出与耗时；退回分支不写终版。

---

## 6. 未验证项与下一步

| 项 | 状态 | 补做方式 |
|---|---|---|
| 远端模型调用与成本 | 未验证 | 配一个远端 API key，把 `REVIEW_MODEL` 换成经 LiteLLM 的别名；重跑 normal/timeout；记录实际模型、token、费用 |
| 远端→远端 fallback | 未验证 | LiteLLM 配置主/备两个模型，把主模型超时设 1ms，重跑 timeout |
| 真人审批与人工耗时 | 未验证 | 找 1 名方案负责人用真实审批界面完成 normal/reject，记录审批时长与修改 diff |
| 7B 评审质量 | 已发现不足 | 用更强模型或规则备份；对同一批 10 份样本做盲评，比较风险发现数 |
| Dify 完整服务 | 未验证 | 按第 5 节步骤，在有 Docker 的机器上跑 |
| 其余 17 个项目 | 仅源码/文档/截图核验 | 按每个项目详情里的“试跑指令”逐项验证；不要把它们标成实测通过 |

## 7. 结论

1. LangGraph 的“checkpoint + interrupt + 幂等导出”在真实运行中成立：退回不丢 v1、超时不重跑前序、重复导出被挡住。
2. Archon 的“wait 节点 + 已完成节点跳过（prior_success）+ 条件导出”也在无模型工作流中成立；它适合做外层流程骨架，但 Agent 与本地模型接入仍需额外验证。
3. 最大的质量风险不是流程，而是**小模型的评审质量**。本次 7B 的评审输出明显弱于规则备份；上线前必须用真实项目做盲评，不要把“模型说 no-go”当结论。
4. Dify 的结论来自源码/文档，不是实测；网站已标“实测受限”，没有混写成通过。
