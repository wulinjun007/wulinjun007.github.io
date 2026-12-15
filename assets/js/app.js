(function () {
  "use strict";

  const D = window.SITE_DATA;
  const C = window.SITE_CONTENT;
  if (!D || !C) return;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const projects = D.projects;
  const byId = Object.fromEntries(projects.map(p => [p.id, p]));

  /* ------------------------------------------------------------------ header */
  const header = $("#siteHeader");
  const bar = $("#progressBar");
  const nav = $("#primaryNav");
  const menuBtn = $("#menuButton");
  const navLinks = $$("a", nav);
  const sectionIds = ["value", "craft", "ai", "workbench", "branches", "models", "traps", "validation"];
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", y > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    let current = "";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && y + 140 >= el.offsetTop) current = id;
    }
    navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + current));
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  });
  navLinks.forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "打开导航菜单");
  }));

  /* ------------------------------------------------------------------ reveal */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -36px 0px" });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------ toast + copy */
  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 1800);
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fall through */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy-target]");
    if (!btn) return;
    const target = document.getElementById(btn.getAttribute("data-copy-target"));
    if (!target) return;
    const ok = await copyText(target.innerText.trim());
    const old = btn.textContent;
    btn.textContent = ok ? "已复制" : "复制失败";
    toast(ok ? "已复制到剪贴板" : "复制失败，请手动选择文本");
    setTimeout(() => { btn.textContent = old; }, 1400);
  });

  /* ------------------------------------------------------------------ 01 value */
  const valuePanel = $("#valuePanel");
  const termColor = { revenue: "var(--orange)", cost: "var(--green)", risk: "var(--blue)", mgmt: "var(--red)" };
  function renderValue(key) {
    const t = C.valueTerms[key];
    if (!t) return;
    const sign = key === "mgmt" ? "对净收益 −" : "对净收益 +";
    valuePanel.innerHTML = `
      <div class="vp-head">
        <div><span class="mono-label">TERM · ${t.label}</span><h3>${t.title}</h3><p>${t.lead}</p></div>
        <span class="vp-tag">${sign}</span>
      </div>
      <div class="vp-grid">
        ${t.cards.map(c => `
          <article class="vp-card" style="--term-color:${termColor[key] || "var(--orange)"}">
            <h4>${c.h}</h4><p>${c.p}</p>
            <div class="vp-action">${c.action}</div>
            <div class="vp-proof">${c.proof}</div>
          </article>`).join("")}
      </div>`;
  }
  $$(".eq-term").forEach(btn => btn.addEventListener("click", () => {
    $$(".eq-term").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderValue(btn.getAttribute("data-term"));
  }));
  renderValue("revenue");

  /* ------------------------------------------------------------------ 04 workbench */
  const groupDefs = [
    { key: "all", label: "全部" },
    { key: "flow", label: "编排与审批" },
    { key: "biz", label: "业务工作流" },
    { key: "agent", label: "多智能体" },
    { key: "model", label: "模型与客户端" },
    { key: "eval", label: "评估与恢复" }
  ];
  const groupMap = {
    archon: "flow", langgraph: "flow", mastra: "flow", "pydantic-ai": "flow",
    dify: "biz", n8n: "biz", langflow: "biz",
    crewai: "agent", "agent-framework": "agent", adk: "agent", "openai-agents": "agent", "vibe-kanban": "agent",
    openhands: "model", litellm: "model", "open-webui": "model", librechat: "model", ollama: "model",
    langfuse: "eval", promptfoo: "eval", temporal: "eval"
  };
  const evidenceClass = (s) => s === "实测通过" ? "pass" : s === "实测受限" ? "limited" : s === "官方演示可见" ? "demo" : "src";
  const whereLabel = (w) => w === "local" ? "本地" : w === "remote" ? "远端" : "本地/远端";
  const nodeMode = (n) => n.kind === "human" ? "human" : n.where === "remote" ? "remote" : n.where === "local" ? "local" : "";

  const spotlightGrid = $("#spotlightGrid");
  spotlightGrid.innerHTML = projects.slice(0, 3).map(p => `
    <button class="spot-card" type="button" data-project="${p.id}" aria-label="打开 ${p.name} 详情">
      <div class="spot-top"><span class="spot-rank">#${String(p.rank).padStart(2, "0")}</span><span class="spot-score">${p.scores.total}</span></div>
      <h3>${p.name}</h3>
      <span class="spot-cat">${p.category} · ${p.kicker}</span>
      <p>${p.summary}</p>
      <div class="spot-flow">${p.flow.map((n, i) => `<span class="mode-${nodeMode(n)}">${n.t}</span>${i < p.flow.length - 1 ? "<i>→</i>" : ""}`).join("")}</div>
      <div class="spot-foot"><span>${p.version} · ${p.license.split("（")[0]}</span><span>打开详情 →</span></div>
    </button>`).join("");

  const shotGallery = $("#shotGallery");
  const shotProjects = projects.filter(p => p.shot);
  shotGallery.innerHTML = shotProjects.map(p => `
    <button class="shot-thumb" type="button" data-project="${p.id}" aria-label="查看 ${p.name} 界面截图与详情">
      <img src="${p.shot.src}" alt="${p.shot.alt}" loading="lazy" width="1600" height="1000">
      <span>${p.name} · 官方界面</span>
    </button>`).join("");
  if (!shotProjects.length) shotGallery.hidden = true;

  const chips = $("#filterChips");
  chips.innerHTML = groupDefs.map((g, i) => `<button class="chip${i === 0 ? " is-active" : ""}" type="button" data-group="${g.key}">${g.label}</button>`).join("");

  const state = { group: "all", q: "", sort: "total" };
  const rankBody = $("#rankBody");
  const tableEmpty = $("#tableEmpty");
  const searchCount = $("#searchCount");
  const searchInput = $("#projectSearch");
  const sortSelect = $("#sortSelect");

  function matches(p) {
    if (state.group !== "all" && groupMap[p.id] !== state.group) return false;
    if (!state.q) return true;
    const hay = [p.name, p.category, p.kicker, p.summary, p.step, p.mechanism, p.borrow, (p.routing || []).join(" "), p.step].join(" ").toLowerCase();
    return hay.includes(state.q);
  }
  function renderTable() {
    const rows = projects.filter(matches).sort((a, b) => {
      if (state.sort === "business") return b.scores.business - a.scores.business || b.scores.total - a.scores.total;
      if (state.sort === "trace") return b.scores.trace - a.scores.trace || b.scores.total - a.scores.total;
      return b.scores.total - a.scores.total || a.rank - b.rank;
    });
    rankBody.innerHTML = rows.map(p => `
      <tr data-project="${p.id}" tabindex="0" role="button" aria-label="查看 ${p.name} 详情">
        <td class="r-rank">${String(p.rank).padStart(2, "0")}</td>
        <td class="r-name"><strong>${p.name}</strong><span>${p.summary}</span></td>
        <td class="r-cat">${p.category}</td>
        <td class="num r-score">${p.scores.business}</td>
        <td class="num r-score">${p.scores.collab}</td>
        <td class="num r-score">${p.scores.trace}</td>
        <td class="num r-score">${p.scores.maint}</td>
        <td class="num r-total">${p.scores.total.toFixed(1)}</td>
        <td><span class="badge ${evidenceClass(p.evidence)}">${p.evidence}</span></td>
      </tr>`).join("");
    tableEmpty.hidden = rows.length !== 0;
    searchCount.textContent = rows.length + " / " + projects.length;
  }
  chips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.group = btn.getAttribute("data-group");
    $$(".chip", chips).forEach(c => c.classList.toggle("is-active", c === btn));
    renderTable();
  });
  searchInput.addEventListener("input", () => { state.q = searchInput.value.trim().toLowerCase(); renderTable(); });
  sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; renderTable(); });
  renderTable();

  function openFromRow(e) {
    const tr = e.target.closest("[data-project]");
    if (!tr) return;
    openProject(tr.getAttribute("data-project"));
  }
  rankBody.addEventListener("click", openFromRow);
  rankBody.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const tr = e.target.closest("[data-project]");
      if (tr) { e.preventDefault(); openProject(tr.getAttribute("data-project")); }
    }
  });
  spotlightGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-project]");
    if (card) openProject(card.getAttribute("data-project"));
  });
  shotGallery.addEventListener("click", (e) => {
    const card = e.target.closest("[data-project]");
    if (card) openProject(card.getAttribute("data-project"));
  });

  /* ------------------------------------------------------------------ modal */
  const modal = $("#projectModal");
  const modalPanel = $(".modal-panel", modal);
  const modalContent = $("#modalContent");
  const modalRank = $("#modalRank");
  let lastFocus = null;
  let modalOpen = false;

  function projectModalHTML(p) {
    const scoreItems = [
      ["业务适配", p.scores.business, 40], ["本地/远端协同", p.scores.collab, 30],
      ["追踪与恢复", p.scores.trace, 20], ["维护与许可", p.scores.maint, 10]
    ];
    const routeBadges = (p.routing || []).map(r => `<span class="m-route-badge">${r}</span>`).join("");
    const shot = p.shot ? `
      <figure class="m-shot">
        <img src="${p.shot.src}" alt="${p.shot.alt}" loading="lazy">
        <figcaption><strong>${p.shot.kind}</strong> · ${p.shot.credit}</figcaption>
      </figure>` : "";
    return `
      <div class="m-head">
        <div>
          <span class="mono-label">#${String(p.rank).padStart(2, "0")} · ${p.category} · ${p.kicker}</span>
          <div class="m-title-row"><h2 id="modalTitle">${p.name}</h2><span class="m-ver">${p.version} · ${p.license}</span></div>
          <p class="m-summary">${p.summary}</p>
          <div class="m-links">${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")}<span style="color:var(--muted)">快照：${D.meta.retrieved} · ★ ${p.stars.toLocaleString()}</span></div>
        </div>
        <div class="m-total"><strong>${p.scores.total.toFixed(1)}</strong><span>加权总分 / 100</span></div>
      </div>
      <div class="m-score-row">
        ${scoreItems.map(([label, val, max]) => `<div class="ms"><strong>${val} <small style="font-size:9px;font-family:var(--mono);font-weight:400;color:var(--muted)">/ ${max}</small></strong>${label}<div class="bar"><i style="width:${(val / max) * 100}%"></i></div></div>`).join("")}
      </div>

      <section class="m-section">
        <h3>中文流程图 · ${p.step}</h3>
        <div class="m-flow-wrap"><div class="m-flow">
          ${p.flow.map(n => `<div class="m-node kind-${n.kind}"><span class="mn-k">${n.k}</span><span class="mn-t">${n.t}</span><span class="mn-s">${n.s}</span><span class="mn-w">${whereLabel(n.where)}</span></div>`).join("")}
        </div></div>
        <p style="margin:9px 0 0;font-size:11px;color:var(--muted);line-height:1.6">按一手资料重绘的机制示意，用于比较流程，不代表原项目界面。</p>
      </section>

      <div class="m-section m-two">
        <div class="m-box"><h4>核心机制</h4><p>${p.mechanism}</p></div>
        <div class="m-box" style="border-left:2px solid var(--orange)"><h4>我能借用的做法</h4><p>${p.borrow}</p></div>
      </div>

      <section class="m-section">
        <h3>环境四问 · 客户端 / 推理 / 交接 / 产物</h3>
        <dl class="m-env">
          <div><dt>客户端在哪运行</dt><dd>${p.run.client}</dd></div>
          <div><dt>推理在哪发生</dt><dd>${p.run.inference}</dd></div>
          <div><dt>智能体如何交接</dt><dd>${p.run.handoff}</dd></div>
          <div><dt>原始数据和产物存哪</dt><dd>${p.run.artifacts}</dd></div>
        </dl>
        <div class="m-routing"><span class="mono-label" style="margin-right:4px">模型选择方式</span>${routeBadges}<p class="m-route-note">${p.routing_note}</p></div>
      </section>

      <section class="m-section">
        <h3>证据与可确认的版本</h3>
        <div class="m-evidence"><span class="badge ${evidenceClass(p.evidence)}">${p.evidence}</span><p>${p.evidence_note}</p></div>
        ${shot}
      </section>

      <section class="m-section">
        <h3>可复制的试跑指令 · 输入 / 动作 / 通过条件</h3>
        <div class="m-trial">
          <div class="trial-head"><span>TERMINAL · ${p.repo}</span><button class="copy-btn copy-dark" data-copy-target="trialCode" type="button">复制指令</button></div>
          <pre id="trialCode">${p.trial.cmd}</pre>
          <dl class="m-trial-grid">
            <div><dt>输入</dt><dd>${p.trial.input}</dd></div>
            <div><dt>动作</dt><dd>${p.trial.action}</dd></div>
            <div><dt>通过条件</dt><dd>${p.trial.pass}</dd></div>
          </dl>
        </div>
        <p class="m-caveat"><strong>边界 / 注意：</strong>${p.caveat}</p>
      </section>`;
  }

  function openProject(id) {
    const p = byId[id];
    if (!p) return;
    lastFocus = document.activeElement;
    modalRank.textContent = "#" + String(p.rank).padStart(2, "0") + " / WORKBENCH · " + p.category;
    modalContent.innerHTML = projectModalHTML(p);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalOpen = true;
    modalPanel.scrollTop = 0;
    requestAnimationFrame(() => modalPanel.focus());
    $$(".m-shot img", modalContent).forEach(img => img.addEventListener("error", () => { const fig = img.closest(".m-shot"); if (fig) fig.remove(); }));
  }
  function closeProject() {
    if (!modalOpen) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    modalOpen = false;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-modal-close]")) closeProject(); });
  document.addEventListener("keydown", (e) => {
    if (!modalOpen) return;
    if (e.key === "Escape") { closeProject(); return; }
    if (e.key === "Tab") {
      const focusables = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', modalPanel).filter(el => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === modalPanel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------------------------ 05 simulator */
  const sim = { key: "normal", i: 0, playing: false, timer: null };
  const simTitle = $("#simTitle"), simRunId = $("#simRunId"), simStatus = $("#simStatus"), simTrack = $("#simTrack"),
    simDetail = $("#simDetail"), simLog = $("#simLog"), simTime = $("#simTime"), simLedger = $("#simLedger"),
    simGuarantee = $("#simGuarantee"), simSummary = $("#simSummary"), simProgress = $("#simProgress"),
    simPrev = $("#simPrev"), simNext = $("#simNext"), simPlay = $("#simPlay"), simReset = $("#simReset");

  const stepStateText = { done: "完成", warn: "回退完成", bad: "已退回", pending: "待处理" };
  function currentScenario() { return C.demo[sim.key]; }
  function stopPlay() {
    if (sim.timer) { clearInterval(sim.timer); sim.timer = null; }
    sim.playing = false;
    if (simPlay) simPlay.textContent = "▶ 自动播放";
  }
  function renderSim() {
    const sc = currentScenario();
    const steps = sc.steps;
    const i = Math.max(0, Math.min(sim.i, steps.length - 1));
    const cur = steps[i];
    simTitle.textContent = sc.label;
    simRunId.textContent = sc.runId;
    simStatus.textContent = sc.status;
    simProgress.textContent = (i + 1) + " / " + steps.length;

    $$(".sim-tab").forEach(t => {
      const active = t.getAttribute("data-scenario") === sim.key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    simTrack.innerHTML = steps.map((s, idx) => {
      const cls = ["sim-step", "is-" + s.state];
      if (idx === i) cls.push("is-current");
      return `<li><button type="button" class="${cls.join(" ")}" data-step="${idx}" aria-label="第 ${idx + 1} 步：${s.label}">
        <span class="ss-num">0${idx + 1}</span><span class="ss-label">${s.label}</span>
        <span class="ss-state"><i class="ss-dot"></i>${stepStateText[s.state] || s.state}</span>
      </button></li>`;
    }).join("");

    simDetail.innerHTML = `<h4>${cur.label} <span class="sd-where">${cur.where}</span></h4><p>${cur.detail}</p>`;
    const logs = [];
    for (let j = 0; j <= i; j++) logs.push(...steps[j].log);
    simLog.textContent = logs.map(l => "› " + l).join("\n");
    simLog.scrollTop = simLog.scrollHeight;
    simTime.textContent = cur.time || "—";

    const files = [];
    for (let j = 0; j <= i; j++) steps[j].files.forEach(f => { if (!files.includes(f)) files.push(f); });
    const newest = new Set(cur.files);
    simLedger.innerHTML = files.map(f => {
      const cls = f.includes("rejected") ? "rejected" : newest.has(f) ? "new" : "";
      return `<li class="${cls}">${f}</li>`;
    }).join("");

    simGuarantee.innerHTML = `<strong>这一路径保证了什么</strong>${sc.guarantee}`;
    simSummary.innerHTML = `<strong>${sc.label}：</strong>${sc.summary}`;
    simPrev.disabled = i === 0;
    simNext.disabled = i === steps.length - 1;
    if (!sim.playing) simPlay.textContent = "▶ 自动播放";
  }
  function selectScenario(key) {
    stopPlay();
    sim.key = key; sim.i = 0;
    renderSim();
  }
  function stepBy(delta) {
    stopPlay();
    const steps = currentScenario().steps;
    sim.i = Math.max(0, Math.min(steps.length - 1, sim.i + delta));
    renderSim();
  }
  $$(".sim-tab").forEach(tab => tab.addEventListener("click", () => selectScenario(tab.getAttribute("data-scenario"))));
  simTrack.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-step]");
    if (!btn) return;
    stopPlay();
    sim.i = Number(btn.getAttribute("data-step"));
    renderSim();
  });
  simPrev.addEventListener("click", () => stepBy(-1));
  simNext.addEventListener("click", () => stepBy(1));
  simReset.addEventListener("click", () => { stopPlay(); sim.i = 0; renderSim(); });
  simPlay.addEventListener("click", () => {
    if (sim.playing) { stopPlay(); return; }
    const steps = currentScenario().steps;
    if (sim.i >= steps.length - 1) sim.i = 0;
    sim.playing = true;
    simPlay.textContent = "⏸ 暂停";
    renderSim();
    simPlay.textContent = "⏸ 暂停";
    sim.timer = setInterval(() => {
      if (sim.i < steps.length - 1) { sim.i += 1; renderSim(); simPlay.textContent = "⏸ 暂停"; }
      else { stopPlay(); }
    }, 1650);
  });
  renderSim();

  /* video fallback */
  const video = $("#branchVideo");
  if (video) {
    const showVideoFallback = () => {
      const wrap = video.closest(".video-wrap");
      if (!wrap || wrap.querySelector(".video-fallback")) return;
      video.style.display = "none";
      const note = document.createElement("div");
      note.className = "video-fallback";
      note.style.cssText = "border:1px dashed var(--line-strong);border-radius:12px;padding:26px 20px;text-align:center;font-size:12.5px;line-height:1.7;color:var(--muted);background:var(--paper)";
      note.innerHTML = "视频文件未加载。<br>可直接操作上方「可交互演练」，三条路径都能逐步查看。";
      wrap.insertBefore(note, wrap.firstChild);
    };
    video.addEventListener("error", showVideoFallback);
    const source = video.querySelector("source");
    if (source) source.addEventListener("error", showVideoFallback);
  }

  /* ------------------------------------------------------------------ 06 models */
  const modelGrid = $("#modelGrid");
  modelGrid.innerHTML = C.models.map(m => `
    <article class="model-card">
      <div class="mc-top"><span class="mc-no">MODEL ${String(m.n).padStart(2, "0")}</span><span class="mc-status ${m.status === "部分落地" ? "partial" : ""}"><i></i>${m.status}</span></div>
      <h4>${m.name}</h4><p>${m.use}</p><div class="mc-where">${m.where}</div>
    </article>`).join("");
  $("#suppGrid").innerHTML = C.supplements.map(m => `
    <article class="supp-card">
      <span class="mc-no">${m.n} · 补充</span><h4>${m.name}</h4><p>${m.use}</p><div class="mc-where">${m.where}</div>
    </article>`).join("");

  /* ------------------------------------------------------------------ 07 traps */
  const groupNames = C.groups;
  const groupMeta = { A: "信息 / 选择", B: "作品集 / 行动", C: "叙事 / 定位", D: "心理 / 执行" };
  const trapGroups = $("#trapGroups");
  trapGroups.innerHTML = ["A", "B", "C", "D"].map(g => {
    const items = C.pitfalls.filter(p => p.g === g);
    return `<section class="trap-group" aria-label="${groupNames[g]}">
      <h3>${groupNames[g]}<span>${groupMeta[g]} · ${items.length} 条</span></h3>
      ${items.map((p, idx) => `<details class="trap-item"${idx === 0 ? " open" : ""}><summary><span class="tno">${String(p.n).padStart(2, "0")}</span>${p.title}</summary><div class="trap-fix"><strong>解法：</strong>${p.fix}</div></details>`).join("")}
    </section>`;
  }).join("");

  /* ------------------------------------------------------------------ 08 validation */
  const valTabs = $("#valTabs"), valDetail = $("#valDetail");
  let valCurrent = 0;
  valTabs.innerHTML = C.validations.map((v, i) => `
    <button class="val-tab${i === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-val="${i}">
      <b>${v.id}</b><span>${v.name}<small>${v.type} · ${v.time}</small></span>
    </button>`).join("");
  const validationNext = {
    A: "通过后：补齐样本到 8 人，并把任务与评分表固定成模板，进入 B。",
    B: "通过后：把有效检查表写进标准评审包，进入 C。",
    C: "通过后：把被引用的资产推给第二个小组，删掉 30% 没人用的内容。",
    D: "通过后：保留网站，继续跑 A 和 B；若 A4 打平，立刻砍站。",
    E: "通过后：再谈收费或内测；先收预付，不先加功能。"
  };
  function renderValidation(i) {
    const v = C.validations[i];
    valCurrent = i;
    $$(".val-tab", valTabs).forEach(t => {
      const active = Number(t.getAttribute("data-val")) === i;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    valDetail.innerHTML = `
      <div class="vd-top">
        <div><span class="mono-label">方案 ${v.id} / ${v.type}</span><h3>${v.name}</h3></div>
        <div class="vd-badges"><span class="vd-badge">${v.time}</span><span class="vd-badge">${v.cost}</span><span class="vd-badge">证据强度：${v.strength}</span></div>
      </div>
      <p class="vd-q">${v.question}</p>
      <div class="vd-grid">
        <div class="vd-block"><h4>样本</h4><p>${v.sample}</p></div>
        <div class="vd-block"><h4>怎么做</h4><ol>${v.steps.map(s => `<li>${s}</li>`).join("")}</ol></div>
        <div class="vd-block"><h4>看哪些指标</h4><ul>${v.metrics.map(s => `<li>${s}</li>`).join("")}</ul></div>
        <div class="vd-block"><h4>通过线</h4><p>${v.pass}</p></div>
      </div>
      <div class="vd-passfail">
        <div class="vd-pass"><strong>通过 → 下一步</strong>${validationNext[v.id] || v.pass}</div>
        <div class="vd-fail"><strong>不通过 → 处理</strong>${v.fail}</div>
      </div>
      <div class="vd-foot"><span><strong>局限：</strong>${v.limit}</span><span><strong>最省时间的做法：</strong>${v.first}</span></div>`;
  }
  valTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-val]");
    if (!btn) return;
    renderValidation(Number(btn.getAttribute("data-val")));
  });
  renderValidation(0);

  /* ------------------------------------------------------------------ image fallback */
  $$(".shot-thumb img").forEach(img => img.addEventListener("error", () => { const b = img.closest(".shot-thumb"); if (b) b.remove(); }));

  /* ------------------------------------------------------------------ body loaded */
  document.documentElement.classList.add("js-ready");
})();
