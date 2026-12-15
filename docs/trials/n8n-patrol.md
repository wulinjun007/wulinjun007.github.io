# n8n 试跑：人工审批 + 退回分支

1. `npx n8n@3.5.8 start`，打开 `http://localhost:5678`，新建 Workflow。
2. 节点顺序：
   - **Form Trigger / Webhook**：接收 `sample/site-brief.md` 文本。
   - **Code**：脱敏、计算输入哈希，输出 `{brief, hash}`。
   - **AI Agent / Basic LLM Chain**：调用本地 Ollama 或远端模型生成评审包草本（提示词照 `docs/trials/archon-patrol.yaml` 的评审包字段）。
   - **Wait**（Resume: Form）：表单字段 `decision`（approve/reject）、`reason`。
   - **IF**：`decision == approve` → 写终版并通知；否则 → 写退回记录、不写终版。
3. 通过条件：Executions 里两条分支都能看到完整输入输出；退回不写终版；重试同一 Execution 不重复发通知。
4. 注意：n8n 使用 Sustainable Use License（fair-code），自托管可内部使用，转售/多租户需核对许可。
