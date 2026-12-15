#!/usr/bin/env python3
"""LangGraph 1.3.3 本地试跑：抽取 → 评审 → 人工审批 → 退回/超时 → 幂等导出。

用法：
  python tests/langgraph/run_demo.py --mode normal|timeout|reject|baseline|all
实际模型：Ollama qwen2.5-coder:7b（本地）。
远端模型：本机没有配置任何远端模型凭证，未验证；timeout 模式用规则备份评审器模拟回退，
          只验证“超时 → 重试一次 → 回退 → 不重跑前序 → 人工可见”的协议与状态。
"""
import argparse, difflib, hashlib, json, socket, sqlite3, sys, time, urllib.error, urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, TypedDict

from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt

ROOT = Path(__file__).resolve().parents[2]
BRIEF_PATH = ROOT / "sample" / "site-brief.md"
RUNS = ROOT / "runs" / "langgraph"
ARTIFACTS = RUNS / "artifacts"
OLLAMA = "http://127.0.0.1:11434/api/chat"
EXTRACT_MODEL = "qwen2.5-coder:7b"
REVIEW_MODEL = "qwen2.5-coder:7b"
NOW = lambda: datetime.now(timezone.utc).isoformat(timespec="seconds")


# --------------------------------------------------------------------------- model
def call_ollama(model: str, system: str, user: str, *, timeout: float = 240.0,
                num_predict: int = 1200, json_mode: bool = True) -> tuple[str, dict]:
    body = json.dumps({
        "model": model,
        "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}],
        "stream": False,
        "format": "json" if json_mode else "",
        "options": {"temperature": 0, "num_predict": num_predict},
    }).encode("utf-8")
    req = urllib.request.Request(OLLAMA, data=body, headers={"Content-Type": "application/json"})
    t0 = time.perf_counter()
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        data = json.load(resp)
    elapsed = round(time.perf_counter() - t0, 2)
    meta = {
        "model": model, "elapsed_s": elapsed, "eval_count": data.get("eval_count"),
        "prompt_tokens": data.get("prompt_eval_count"), "eval_duration_s": round(data.get("eval_duration", 0) / 1e9, 2),
        "tokens_per_s": round((data.get("eval_count") or 0) / max(data.get("eval_duration", 1) / 1e9, 0.001), 1),
        "done_reason": data.get("done_reason"),
    }
    return data["message"]["content"], meta


def parse_json(text: str) -> dict:
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        start, end = text.find("{"), text.rfind("}")
        if start >= 0 and end > start:
            return json.loads(text[start:end + 1])
        raise


# --------------------------------------------------------------------------- prompts
EXTRACT_SYSTEM = "你是严谨的机器人方案评审助理。只输出合法 JSON，不要 markdown 或解释。"
EXTRACT_USER = """从下面的机器人现场评审材料中抽取“硬约束”。只输出 JSON 对象，格式：
{"constraints":[{"constraint":"...","source":"客户访谈-设备经理","type":"预算/工期/场地/网络/安全/作业/商务"}],"conflicts":["..."]}
要求：最多 12 条；source 必须引用材料中的角色或章节；不要编造材料里没有的数字；找出至少 2 条口径冲突。
材料：
""" 

REVIEW_SYSTEM = "你是机器人方案评审的红队。只输出合法 JSON，不要重写方案。"
REVIEW_USER = """根据原始材料和抽取的约束，做红队评审。只输出 JSON：
{"verdict":"go|conditional|no-go","findings":[{"issue":"...","evidence":"...","why":"...","fix":"...","severity":"blocker|high|medium"}],"missing":["..."],"conflicts":["..."]}
重点找：无出处的数字/承诺；被忽略的硬约束；无法验收的指标。最多 6 条 finding。
原始材料（节选）：
__BRIEF__

已抽取约束：
__CONSTRAINTS__
"""


def rule_backup_review() -> dict:
    """timeout 模式使用的本地确定性备份评审器；不调用任何模型。"""
    return {
        "verdict": "conditional",
        "findings": [
            {"issue": "“100% 替代夜班保安”没有工作量测量、排班和成本依据", "evidence": "客户设备经理：最好两台机器人把 6000 平米全包了，100% 替代夜班保安", "why": "把愿望写成承诺，验收时无法证明，容易演变成客诉或赔款", "fix": "改为有条件目标：先做夜班巡更工时测量，POC 只验证告警与巡更覆盖率", "severity": "blocker"},
            {"issue": "30 天上线与“尚无第三方安全评估、无接口文档”冲突", "evidence": "客户采购：最好 30 天上线；客户 EHS：尚无第三方安全评估报告", "why": "安全评估和门禁/监控接口是前置条件，未确认就承诺工期", "fix": "工期改为“前置条件关闭后 30 天”；把安全评估与接口文档列为启动条件", "severity": "high"},
            {"issue": "80 万预算边界未定义，缺少充电位、网络改造、接口开发", "evidence": "客户采购：预算 80 万以内，含税含实施，付款节点未定", "why": "范围不清时预算必然穿透，后期变更会拖慢验收", "fix": "在报价前拆分 BOM 假设、网络改造、接口开发、备件与培训边界", "severity": "high"},
            {"issue": "办公室“可以对接”没有接口文档", "evidence": "现场材料：已有门禁和视频监控，品牌/型号/接口未提供", "why": "接口协议、点位、权限与网络策略未知，集成工作量不可估", "fix": "POC 前拿到接口清单与测试账号；否则按独立告警方案报价", "severity": "high"},
            {"issue": "30 秒告警没有验收测量方法", "evidence": "作业要求：发现越界后 30 秒内告警到值班室", "why": "起止点、样本量、夜间网络条件未定义，无法一致验收", "fix": "定义为“平台收到越界事件到值班室终端响铃 ≤30s，20 次样本，P90 达标，排除人为确认时间”", "severity": "medium"},
            {"issue": "3 cm 门槛、切削液与 B 区 Wi-Fi 盲区需要现场验证", "evidence": "一线班长：A 区门口 3 厘米门槛；地上有时有切削液；B 区西侧 Wi-Fi 老掉线", "why": "直接决定底盘通过性、打滑风险与网络方案", "fix": "踏勘实测 + POC 路线复测；盲区补 AP 或采用边缘缓存并验证告警时延", "severity": "high"},
        ],
        "missing": ["夜班保安工时与巡更路线基线", "安全评估责任方与预算", "门禁/监控接口文档", "充电位与网络改造责任边界"],
        "conflicts": ["100% 替代人工 vs EHS 人机混行与安全评估未完成", "30 天上线 vs 无安全报告/接口文档", "两台覆盖 6000㎡ vs 3 处 Wi-Fi 盲区与叉车混行"],
    }


# --------------------------------------------------------------------------- state
class S(TypedDict, total=False):
    mode: str
    run_id: str
    input_hash: str
    idempotency_key: str
    brief: str
    constraints: list
    conflicts: list
    review: dict
    draft_md: str
    version: int
    decision: str
    human_reason: str
    human_edits: list
    repaired: bool
    outcome: str
    artifacts: list
    node_runs: dict
    model_calls: list
    fallback_used: bool
    export_result: dict

def bump(state: S, node: str) -> dict:
    runs = dict(state.get("node_runs") or {})
    runs[node] = runs.get(node, 0) + 1
    return runs

def art_dir(state: S) -> Path:
    d = ARTIFACTS / state["mode"]
    d.mkdir(parents=True, exist_ok=True)
    return d

def write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")

def add_art(state: S, rel: str) -> list:
    arts = list(state.get("artifacts") or [])
    if rel not in arts:
        arts.append(rel)
    return arts

def compose_draft(constraints: list, review: dict) -> str:
    lines = ["# 机加车间夜间巡检与越界告警 · 方案评审包（草稿）", "",
             f"> 生成时间：{NOW()} · 状态：待人工审批", "",
             "## 1. 结论（待审批）", "",
             "有条件接。先完成夜班巡更工时测量、现场安全初筛和接口清单，再锁范围与工期；POC 只验证可测项。", "",
             "## 2. 现场约束清单", ""]
    for i, c in enumerate(constraints, 1):
        lines.append(f"{i}. {c.get('constraint','')}（出处：{c.get('source','未标注')}；类型：{c.get('type','未分类')}）")
    lines += ["", "## 3. 风险与评审意见", ""]
    for f in review.get("findings", []):
        lines.append(f"- [{f.get('severity','?')}] {f.get('issue','')} → {f.get('fix','')}")
    lines += ["", "## 4. POC 验收标准（草案）", "",
              "- 越界告警时延：平台收到事件到值班室终端响铃 ≤30s，20 次样本，P90 达标；人工确认时间不计入。",
              "- 巡检覆盖率：按批准路线夜间 4 次/班，连续 5 班，漏巡 0 次。",
              "- 误报率：以 37 条历史告警回放 + 20 次现场测试为样本，误报 ≤2 次/班。", "",
              "## 5. 未决项", ""]
    for q in review.get("missing", []):
        lines.append(f"- {q}")
    lines += ["", "## 6. 客户原话与风险提示", "",
              "- 客户设备经理希望“100% 替代夜班保安”。当前按“不以 100% 替代为验收目标”处理，需先做工时测量与成本核算（待人工确认）。", ""]
    return "\n".join(lines)


# --------------------------------------------------------------------------- nodes
def node_intake(state: S):
    h = hashlib.sha256(state["brief"].encode("utf-8")).hexdigest()
    key = hashlib.sha256((h + "|patrol-review-v1").encode()).hexdigest()[:16]
    d = art_dir(state)
    write_text(d / "input" / "brief.sha256", h + "\n")
    write_text(d / "input" / "site-brief.copy.md", state["brief"])
    return {"input_hash": h, "idempotency_key": key, "version": 1,
            "artifacts": ["input/brief.sha256"], "node_runs": bump(state, "intake")}


def node_extract(state: S):
    t0 = time.perf_counter()
    content, meta = call_ollama(EXTRACT_MODEL, EXTRACT_SYSTEM, EXTRACT_USER + state["brief"][:5200],
                                timeout=240, num_predict=1200)
    data = parse_json(content)
    constraints = data.get("constraints") or []
    if len(constraints) < 6:
        raise ValueError(f"constraint schema check failed: got {len(constraints)}")
    for c in constraints:
        if not c.get("constraint") or not c.get("source"):
            raise ValueError("constraint missing field")
    meta["stage"] = "extract"; meta["wall_s"] = round(time.perf_counter() - t0, 2)
    d = art_dir(state)
    write_text(d / "constraints.v1.json", json.dumps({"constraints": constraints, "conflicts": data.get("conflicts", [])}, ensure_ascii=False, indent=2))
    return {"constraints": constraints, "conflicts": data.get("conflicts", []),
            "artifacts": add_art(state, "constraints.v1.json"),
            "model_calls": (state.get("model_calls") or []) + [meta],
            "node_runs": bump(state, "extract")}


def node_review(state: S):
    calls = list(state.get("model_calls") or [])
    fallback = bool(state.get("fallback_used"))
    review = None
    if state["mode"] == "timeout":
        # 真实触发两次本地连接超时：timeout=0.05s；随后回退到确定性备份评审器
        for attempt in (1, 2):
            t0 = time.perf_counter()
            try:
                call_ollama(REVIEW_MODEL, REVIEW_SYSTEM, REVIEW_USER.replace("__BRIEF__", state["brief"][:2200]).replace("__CONSTRAINTS__", json.dumps(state["constraints"], ensure_ascii=False)),
                            timeout=0.05, num_predict=900)
                calls.append({"stage": "review", "model": REVIEW_MODEL, "attempt": attempt, "status": "unexpected_success"})
            except (socket.timeout, TimeoutError, urllib.error.URLError) as e:
                calls.append({"stage": "review", "model": REVIEW_MODEL, "attempt": attempt, "status": "timeout",
                              "error": type(e).__name__, "wall_s": round(time.perf_counter() - t0, 2)})
        review = rule_backup_review()
        calls.append({"stage": "review", "model": "rule-based-backup", "status": "fallback_success", "elapsed_s": 0.0})
        fallback = True
    else:
        t0 = time.perf_counter()
        content, meta = call_ollama(REVIEW_MODEL, REVIEW_SYSTEM, REVIEW_USER.replace("__BRIEF__", state["brief"][:2200]).replace("__CONSTRAINTS__", json.dumps(state["constraints"], ensure_ascii=False)),
                                    timeout=240, num_predict=900)
        review = parse_json(content)
        meta["stage"] = "review"; meta["wall_s"] = round(time.perf_counter() - t0, 2)
        calls.append(meta)
    review["verdict"] = review.get("verdict") or "conditional"
    review["findings"] = review.get("findings") or []
    d = art_dir(state)
    write_text(d / "review.v1.json", json.dumps(review, ensure_ascii=False, indent=2))
    draft = compose_draft(state["constraints"], review)
    write_text(d / "proposal.draft.v1.md", draft)
    arts = list(state.get("artifacts") or [])
    for _rel in ["review.v1.json", "proposal.draft.v1.md"]:
        if _rel not in arts: arts.append(_rel)
    return {"review": review, "draft_md": draft, "artifacts": arts, "model_calls": calls,
            "fallback_used": fallback, "node_runs": bump(state, "review")}


def node_human_gate(state: S):
    payload = {
        "what": f"方案评审包 v{state['version']} 等待审批",
        "why": "涉及 100% 替代人工的承诺、30 天工期和 80 万预算边界，必须由方案负责人决定",
        "recommendation": "有条件接：先做工时测量、安全初筛与接口清单，再锁工期",
        "options": ["approve（可附修改）", "reject（必须写理由）"],
        "version": state["version"], "run_id": state["run_id"],
        "review_verdict": state["review"].get("verdict"),
        "findings": len(state["review"].get("findings", [])),
        "draft_head": state["draft_md"][:600],
        "fallback_used": state.get("fallback_used", False),
    }
    decision = interrupt(payload)
    d = art_dir(state)
    action = (decision or {}).get("decision", "reject")
    if action == "approve":
        original = state["draft_md"]
        edits = decision.get("edits") or []
        final_md = original
        for ed in edits:
            if ed.get("from") and ed.get("from") in final_md:
                final_md = final_md.replace(ed["from"], ed.get("to", ""))
        if edits:
            diff = "".join(difflib.unified_diff(original.splitlines(True), final_md.splitlines(True),
                                                fromfile=f"proposal.draft.v{state['version']}.md",
                                                tofile=f"proposal.final.v{state['version']}.md"))
            write_text(d / f"diff.v{state['version']}.patch", diff)
        approval = {"decision": "approve", "reason": decision.get("reason", ""), "edits": edits,
                    "approver": decision.get("approver", "SE-lead"), "at": NOW(),
                    "version": state["version"], "run_id": state["run_id"],
                    "fallback_used": state.get("fallback_used", False)}
        write_text(d / f"approval.v{state['version']}.json", json.dumps(approval, ensure_ascii=False, indent=2))
        write_text(d / f"proposal.final.v{state['version']}.md", final_md)
        arts = list(state.get("artifacts") or [])
        for rel in [f"diff.v{state['version']}.patch", f"approval.v{state['version']}.json", f"proposal.final.v{state['version']}.md"]:
            if rel not in arts: arts.append(rel)
        return {"decision": "approve", "human_reason": decision.get("reason", ""), "human_edits": edits,
                "draft_md": final_md, "artifacts": arts, "node_runs": bump(state, "human_gate")}
    else:
        reason = (decision or {}).get("reason", "未填写理由")
        approval = {"decision": "reject", "reason": reason, "at": NOW(), "version": state["version"],
                    "run_id": state["run_id"], "final_export": "blocked"}
        write_text(d / f"approval.v{state['version']}.rejected.json", json.dumps(approval, ensure_ascii=False, indent=2))
        arts = add_art(state, f"approval.v{state['version']}.rejected.json")
        return {"decision": "reject", "human_reason": reason, "artifacts": arts, "node_runs": bump(state, "human_gate")}


def node_repair(state: S):
    # 人工退回：保留 v1；只生成补证清单和 v2 草稿，不重跑 extract，也不重新调用模型评审
    d = art_dir(state)
    reason = state.get("human_reason", "")
    tasks = ["## 补证清单（由人工退回触发）", "", f"- 退回理由：{reason}",
             "- 补夜班保安 2 人的排班、巡更路线与工时测量（至少 5 个夜班）",
             "- 补安全评估责任方、预算与启动条件",
             "- 补门禁/监控接口清单与测试账号",
             "- 补 30 秒告警的测量方法：起点、终点、20 次样本、P90",
             "- 把“100% 替代”从结论改为待验证假设"]
    write_text(d / "repair.tasks.md", "\n".join(tasks) + "\n")
    v2 = state["draft_md"].replace(
        "客户设备经理希望“100% 替代夜班保安”。当前按“不以 100% 替代为验收目标”处理，需先做工时测量与成本核算（待人工确认）。",
        "客户设备经理提出“100% 替代夜班保安”的愿望。本版不将其作为结论：需先完成 5 个夜班工时测量、成本核算与 EHS 评估，再判断替代比例。")
    v2 = v2.replace("（草稿）", "（v2 · 补证后待审）", 1)
    v2 += "\n## 7. 人工退回记录\n\n- 退回理由：" + reason + "\n- v1 原稿保留；本版只修改了受影响段落，未重新抽取全部约束。\n"
    write_text(d / "proposal.draft.v2.md", v2)
    write_text(d / "constraints.v2.json", json.dumps({"constraints": state["constraints"], "conflicts": state.get("conflicts", []), "note": "unchanged; only affected claim repaired"}, ensure_ascii=False, indent=2))
    arts = list(state.get("artifacts") or [])
    for rel in ["repair.tasks.md", "proposal.draft.v2.md", "constraints.v2.json"]:
        if rel not in arts: arts.append(rel)
    return {"version": 2, "draft_md": v2, "repaired": True, "decision": "", "artifacts": arts,
            "node_runs": bump(state, "repair")}


def write_final_idempotent(state: S) -> dict:
    d = art_dir(state)
    v = state["version"]
    md_rel = f"final/proposal.v{v}.md"
    json_rel = f"final/proposal.v{v}.json"
    md_path, json_path = d / md_rel, d / json_rel
    key = state["idempotency_key"] + f"-v{v}"
    if md_path.exists() and json_path.exists():
        return {"written": False, "idempotency_hit": True, "files": [md_rel, json_rel],
                "key": key, "version": v, "idempotency_key_used": state["idempotency_key"]}
    write_text(md_path, state["draft_md"])
    payload = {
        "run_id": state["run_id"], "version": v, "mode": state["mode"], "outcome": "approved",
        "idempotency_key": key, "input_hash": state["input_hash"],
        "model_calls": state["model_calls"], "constraints": state["constraints"],
        "review": state["review"], "human_edits": state.get("human_edits", []),
        "human_reason": state.get("human_reason", ""), "fallback_used": state.get("fallback_used", False),
        "node_runs": state["node_runs"], "finalized_at": NOW(),
    }
    write_text(json_path, json.dumps(payload, ensure_ascii=False, indent=2))
    return {"written": True, "idempotency_hit": False, "files": [md_rel, json_rel], "key": key, "version": v,
            "idempotency_key_used": state["idempotency_key"]}


def node_export(state: S):
    res = write_final_idempotent(state)
    arts = list(state.get("artifacts") or [])
    for rel in res["files"]:
        if rel not in arts: arts.append(rel)
    return {"outcome": "approved", "export_result": res, "artifacts": arts, "node_runs": bump(state, "export")}


def node_rejected(state: S):
    return {"outcome": "rejected", "export_result": {"written": False, "reason": "not approved"}, "node_runs": bump(state, "rejected")}


def route_after_gate(state: S) -> str:
    if state.get("decision") == "approve":
        return "export"
    if state.get("version", 1) == 1:
        return "repair"
    return "rejected"


# --------------------------------------------------------------------------- graph
def build_graph(checkpoint_path: Path):
    g = StateGraph(S)
    g.add_node("intake", node_intake)
    g.add_node("extract", node_extract)
    g.add_node("review", node_review)
    g.add_node("human_gate", node_human_gate)
    g.add_node("repair", node_repair)
    g.add_node("export", node_export)
    g.add_node("rejected", node_rejected)
    g.add_edge(START, "intake")
    g.add_edge("intake", "extract")
    g.add_edge("extract", "review")
    g.add_edge("review", "human_gate")
    g.add_conditional_edges("human_gate", route_after_gate, {"export": "export", "repair": "repair", "rejected": "rejected"})
    g.add_edge("repair", "human_gate")
    g.add_edge("export", END)
    g.add_edge("rejected", END)
    conn = sqlite3.connect(str(checkpoint_path), check_same_thread=False)
    return g.compile(checkpointer=SqliteSaver(conn)), conn


def snapshot_hashes(mode: str, rels: list) -> dict:
    d = ARTIFACTS / mode
    out = {}
    for rel in rels:
        p = d / rel
        if p.exists():
            out[rel] = hashlib.sha256(p.read_bytes()).hexdigest()
    return out


def invoke_with_resume(app, cfg, payload, mode, log):
    result = app.invoke(payload, cfg)
    interrupts = result.get("__interrupt__") or []
    if not interrupts:
        return result, []
    gates = []
    for it in interrupts:
        gates.append(it.value if hasattr(it, "value") else it)
    log.append({"event": "interrupt", "payload": gates[0]})
    return result, gates


def run_mode(mode: str) -> dict:
    print(f"\n=== mode: {mode} ===", flush=True)
    for p in [ARTIFACTS / mode, RUNS / f"checkpoints_{mode}.sqlite"]:
        if p.is_dir():
            import shutil; shutil.rmtree(p)
        elif p.exists():
            p.unlink()
    brief = BRIEF_PATH.read_text(encoding="utf-8")
    app, conn = build_graph(RUNS / f"checkpoints_{mode}.sqlite")
    cfg = {"configurable": {"thread_id": f"patrol-7f3a-{mode}"}}
    log = []
    t0 = time.perf_counter()
    init = {"mode": mode, "run_id": f"patrol-7f3a-{mode}", "brief": brief, "version": 1,
            "artifacts": [], "node_runs": {}, "model_calls": [], "fallback_used": False}
    result, gates = invoke_with_resume(app, cfg, init, mode, log)
    t_first = round(time.perf_counter() - t0, 2)
    print(f"first interrupt after {t_first}s; gates={len(gates)}", flush=True)
    if not gates:
        raise RuntimeError(f"expected interrupt, got outcome={result.get('outcome')}")
    g1 = gates[0]
    run_summary: dict[str, Any] = {"mode": mode, "thread_id": cfg["configurable"]["thread_id"],
                                   "first_interrupt_after_s": t_first, "first_gate": g1,
                                   "first_gate_version": g1.get("version"), "human_edits": [], "checks": {}}

    if mode == "reject":
        # v1 hashes before reject
        d = ARTIFACTS / mode
        v1_rels = ["constraints.v1.json", "review.v1.json", "proposal.draft.v1.md", "input/brief.sha256"]
        before = snapshot_hashes(mode, v1_rels)
        reject_payload = {"decision": "reject", "reason": "把“100% 替代夜班保安”写成结论，缺夜班保安 2 人的工时测量与成本依据；30 天工期未扣安全评估与接口清单。", "approver": "SE-lead"}
        result2 = app.invoke(Command(resume=reject_payload), cfg)
        interrupts2 = result2.get("__interrupt__") or []
        if not interrupts2:
            raise RuntimeError("expected second interrupt after repair")
        g2 = interrupts2[0].value if hasattr(interrupts2[0], "value") else interrupts2[0]
        log.append({"event": "interrupt", "payload": g2})
        after_reject = snapshot_hashes(mode, v1_rels)
        v1_untouched = before == after_reject and len(before) == len(v1_rels)
        print(f"after reject: v1 untouched={v1_untouched}; v2 gate version={g2.get('version')}", flush=True)
        run_summary["checks"]["v1_untouched_after_reject"] = v1_untouched
        run_summary["checks"]["v2_waiting_with_fallback"] = g2.get("version") == 2
        # v2 exists before approval and no final dir yet
        run_summary["checks"]["v1_final_absent_before_v2_approval"] = not (d / "final" / "proposal.v1.md").exists()
        approve2 = {"decision": "approve", "reason": "补证清单和 v2 措辞可接受；进入 POC 前置条件确认", "edits": [], "approver": "SE-lead"}
        result3 = app.invoke(Command(resume=approve2), cfg)
        # second reject path check would be a separate test; here approve v2
        final_state = result3
        run_summary["checks"]["v1_still_untouched_after_v2_final"] = snapshot_hashes(mode, v1_rels) == before
        run_summary["checks"]["final_v1_absent"] = not (d / "final" / "proposal.v1.md").exists()
        run_summary["checks"]["final_v2_exists"] = (d / "final" / "proposal.v2.md").exists()
    else:
        edits = []
        if mode in ("normal", "timeout"):
            edits = [{"from": "当前按“不以 100% 替代为验收目标”处理，需先做工时测量与成本核算（待人工确认）。",
                      "to": "人工审批补充：不以 100% 替代为验收目标；先完成 5 个夜班巡更工时测量（22:00–05:00，含叉车混行时段），再评估替代比例。"}]
        approve = {"decision": "approve", "reason": "有条件接；POC 聚焦告警时延、巡更覆盖率与误报率", "edits": edits, "approver": "SE-lead"}
        result2 = app.invoke(Command(resume=approve), cfg)
        final_state = result2
        run_summary["human_edits"] = edits

    # duplicate export / idempotency test: call export again on final state
    if final_state.get("outcome") == "approved":
        dup = write_final_idempotent(final_state)
        run_summary["duplicate_export"] = dup

    conn.close()
    elapsed = round(time.perf_counter() - t0, 2)
    run_summary.update({
        "elapsed_s": elapsed,
        "outcome": final_state.get("outcome"),
        "version": final_state.get("version"),
        "node_runs": final_state.get("node_runs"),
        "model_calls": final_state.get("model_calls"),
        "fallback_used": final_state.get("fallback_used"),
        "artifacts": final_state.get("artifacts"),
        "export_result": final_state.get("export_result"),
        "log": log,
        "final_md_excerpt": (final_state.get("draft_md") or "")[:900],
    })
    # assertions per mode
    checks = run_summary["checks"]
    if mode == "normal":
        checks["extract_ran_once"] = final_state["node_runs"].get("extract") == 1
        checks["human_gate_ran_once"] = final_state["node_runs"].get("human_gate") == 1
        checks["final_v1_exists"] = (ARTIFACTS / mode / "final" / "proposal.v1.md").exists()
        checks["duplicate_export_blocked"] = dup.get("idempotency_hit") is True and dup.get("written") is False
        checks["human_edit_applied"] = "人工审批补充" in (final_state.get("draft_md") or "")
    elif mode == "timeout":
        checks["extract_ran_once"] = final_state["node_runs"].get("extract") == 1
        checks["review_ran_once_with_fallback"] = final_state["node_runs"].get("review") == 1 and final_state.get("fallback_used") is True
        checks["fallback_visible_to_human"] = g1.get("fallback_used") is True
        checks["duplicate_export_blocked"] = dup.get("idempotency_hit") is True
        checks["final_v1_exists"] = (ARTIFACTS / mode / "final" / "proposal.v1.md").exists()
    elif mode == "reject":
        checks["extract_ran_once"] = final_state["node_runs"].get("extract") == 1
        checks["review_ran_once"] = final_state["node_runs"].get("review") == 1
        checks["human_gate_ran_twice"] = final_state["node_runs"].get("human_gate") == 2
        checks["repair_ran_once"] = final_state["node_runs"].get("repair") == 1
        checks["final_v2_exists"] = (ARTIFACTS / mode / "final" / "proposal.v2.md").exists()

    out_path = RUNS / f"mode_{mode}.json"
    write_text(out_path, json.dumps(run_summary, ensure_ascii=False, indent=2))
    print(json.dumps({"mode": mode, "outcome": run_summary["outcome"], "version": run_summary["version"],
                      "elapsed_s": elapsed, "node_runs": final_state.get("node_runs"), "checks": checks}, ensure_ascii=False, indent=2), flush=True)
    return run_summary


def run_baseline() -> dict:
    print("\n=== baseline: single model, one call ===", flush=True)
    brief = BRIEF_PATH.read_text(encoding="utf-8")
    prompt = """请直接输出一份《机器人方案评审包》，用 Markdown，包含：结论（接/不接/有条件接）、现场约束清单（每条带出处）、需求分类、风险清单、POC 验收标准、追问清单。材料如下：
""" + brief[:5200]
    content, meta = call_ollama(EXTRACT_MODEL, "你是机器人产品方案工程师。输出完整、可执行的中文评审包。", prompt,
                                timeout=300, num_predict=1400, json_mode=False)
    write_text(RUNS / "baseline_qwen25coder7b.md", content)
    out = {"model": meta, "elapsed_s": meta["elapsed_s"], "file": "runs/langgraph/baseline_qwen25coder7b.md",
           "chars": len(content), "has_citation": "客户" in content, "has_poc": "POC" in content or "验收" in content,
           "sections": [s for s in ["约束", "风险", "验收", "追问"] if s in content]}
    write_text(RUNS / "baseline_meta.json", json.dumps(out, ensure_ascii=False, indent=2))
    print(json.dumps(out, ensure_ascii=False, indent=2), flush=True)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", default="all", choices=["normal", "timeout", "reject", "baseline", "all"])
    args = ap.parse_args()
    RUNS.mkdir(parents=True, exist_ok=True)
    ARTIFACTS.mkdir(parents=True, exist_ok=True)
    modes = ["baseline", "normal", "timeout", "reject"] if args.mode == "all" else [args.mode]
    summary = {}
    for m in modes:
        summary[m] = run_baseline() if m == "baseline" else run_mode(m)
    if args.mode == "all":
        write_text(RUNS / "run_log.json", json.dumps({"generated_at": NOW(), "brief": "sample/site-brief.md",
                                                     "environment": {"ollama": "http://127.0.0.1:11434", "extract_model": EXTRACT_MODEL, "review_model": REVIEW_MODEL,
                                                                     "langgraph": "1.3.3", "remote_model": "unverified: no remote credentials on this machine"},
                                                     "runs": {k: {kk: vv for kk, vv in v.items() if kk not in ("first_gate", "final_md_excerpt")} for k, v in summary.items()}},
                                                    ensure_ascii=False, indent=2))
        print("\nwrote runs/langgraph/run_log.json")


if __name__ == "__main__":
    main()
