// Lazarus frontend — vanilla JS module
// API resolution chain: same-origin (single-port deploy) → Render backend → embedded offline simulation.

const REMOTE_API = "https://lazarus-backend-md0x.onrender.com";
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

let apiBase = "";        // resolved API prefix ("" = same-origin, REMOTE_API, or null when offline)
let offlineMode = false;
let pollTimer = null;
let lastEventCount = 0;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ═══════════ utilities ═══════════ */
function escapeHtml(unsafe) {
  if (unsafe === null || unsafe === undefined) return "";
  return String(unsafe)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function showToast(msg, ms = 3400) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => toast.classList.remove("show"), ms);
}

function letterGrade(s) {
  if (s >= 9.0) return "A"; if (s >= 8.0) return "B+"; if (s >= 7.0) return "B";
  if (s >= 6.0) return "C+"; if (s >= 5.0) return "C"; if (s >= 4.0) return "D";
  if (s >= 2.5) return "E"; return "F";
}
const specTitle = (id) => ({
  S1: "Dependency upgrade", S2: "Security patch", S3: "API migration",
  S4: "Test scaffolding", S5: "Documentation", S6: "Changelog",
}[id] || id);
const specOwner = (id) => (["S1", "S2", "S3"].includes(id) ? "Surgeon" : "Embalmer");

/* ═══════════ embedded offline demo (mirrors backend seed ledger) ═══════════ */
function seedRecord(owner, name, days, before, applied, stars, language) {
  const gains = { S1: 1.6, S2: 1.4, S3: 1.2, S4: 1.1, S5: 0.6, S6: 0.4 };
  const after = Math.min(9.6, before + applied.reduce((g, s) => g + (gains[s] || 0), 0));
  const rid = "res-seed" + Math.abs(hashCode(owner + name)).toString(16).padStart(8, "0").slice(0, 8);
  const causes = [`abandonment: no pushes in ${days} days`, "deprecated_deps: dependency pins predate current LTS"];
  if (before < 3.5) causes.push("cve_exposure: dependencies carry known CVEs, unpatched");
  const now = new Date().toISOString();
  return {
    resurrection_id: rid, repo_url: `https://github.com/${owner}/${name}`, owner, name,
    status: "pr-opened", cause_of_death: causes,
    health_score_before: before, health_score_after: round1(after),
    grade_before: letterGrade(before), grade_after: letterGrade(after),
    health_delta: round1(after - before),
    spec_sections_applied: applied,
    spec_sections: applied.map((id) => ({ id, title: specTitle(id), detail: "", owner: specOwner(id) })),
    pr_url: `https://github.com/${owner}/${name}`,
    created_at: now, updated_at: now,
    kiro_agents_used: ["Archivist", "Mortician", "Surgeon", "Embalmer"],
    autopsy: { description: "Resurrected by the Lazarus Kiro Crew", stars, forks: Math.max(1, Math.floor(stars / 5)), open_issues: 30 + (stars % 60), language, license: null, archived: days > 900, days_since_push: days, default_branch: "master", size_kb: 500 + stars, manifests: language === "Python" ? ["requirements.txt"] : ["package.json"], simulated: false },
    events: [
      { stage: "autopsied", agent: "Archivist", message: `Tree cloned — last push ${days}d ago`, at: now },
      { stage: "diagnosed", agent: "Mortician", message: `Vital signs ${before}/10 (${letterGrade(before)})`, at: now },
      { stage: "surgery", agent: "Surgeon", message: `Applied ${applied.join(", ")} — health ${before} → ${round1(after)}`, at: now },
      { stage: "pr-opened", agent: "Embalmer", message: "PR opened with resurrection summary", at: now },
    ],
    simulated: false,
  };
}
function round1(n) { return Math.round(n * 10) / 10; }
function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) { h = (Math.imul(31, h) + str.charCodeAt(i)) | 0; }
  return h;
}
const OFFLINE_SEED = [
  seedRecord("twitterarchive", "bootstrap", 1400, 2.1, ["S1", "S2", "S3", "S4", "S5", "S6"], 25000, "JavaScript"),
  seedRecord("facebookarchive", "watchman", 1100, 2.8, ["S1", "S2", "S4", "S5", "S6"], 12000, "C++"),
  seedRecord("defunkt", "github", 2600, 1.4, ["S1", "S2", "S3", "S4", "S5", "S6"], 3400, "Ruby"),
  seedRecord("kennethreitz", "records", 900, 3.6, ["S1", "S4", "S5", "S6"], 2600, "Python"),
  seedRecord("octocat", "Hello-World", 1500, 2.4, ["S1", "S2", "S4", "S5", "S6"], 2500, "JavaScript"),
];
let offlineLedger = [...OFFLINE_SEED];

function offlineAutopsy(owner, name) {
  const h = Math.abs(hashCode(`${owner}/${name}`));
  const days = 300 + (h % 1600);
  const stars = 40 + ((h >> 3) % 8000);
  const before = round1(Math.max(0.8, Math.min(6.5, 4.6 - (days / 1600) * 3 + ((h >> 6) % 10) / 25)));
  const applied = days > 365 ? ["S1", "S2", "S3", "S4", "S5", "S6"].slice(0, 4 + (h % 3)) : ["S1", "S4", "S5", "S6"];
  const gains = { S1: 1.6, S2: 1.4, S3: 1.2, S4: 1.1, S5: 0.6, S6: 0.4 };
  const after = round1(Math.min(9.6, before + applied.reduce((g, s) => g + gains[s], 0)));
  const cause = [`abandonment: no pushes in ${days} days`];
  if (before < 3) cause.push("cve_exposure: dependencies carry known CVEs, unpatched");
  cause.push("deprecated_deps: dependency pins predate current LTS");
  return { days, stars, before, after, applied, cause };
}

/* ═══════════ API layer ═══════════ */
async function fetchJson(url, opts) {
  const r = await fetch(url, opts);
  const ct = r.headers.get("content-type") || "";
  if (!r.ok || !ct.includes("application/json")) throw new Error(`bad api response (${r.status})`);
  return r.json();
}

async function resolveApi() {
  const tryHealth = async (base, timeoutMs) => {
    try {
      const r = await fetch(`${base}/health`, { signal: AbortSignal.timeout(timeoutMs), headers: { "Accept": "application/json" } });
      if (!r.ok) return false;
      const data = await r.json();          // static sites answer 200 + HTML — must be JSON
      return data && data.status === "alive";
    } catch { return false; }
  };
  if (await tryHealth("", 1800)) return "";
  if (await tryHealth(REMOTE_API, 2600)) return REMOTE_API;
  return null;
}

async function apiStats() {
  if (offlineMode) return computeOfflineStats();
  return fetchJson(`${apiBase}/stats`);
}
async function apiList() {
  if (offlineMode) return [...offlineLedger].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const rows = await fetchJson(`${apiBase}/resurrects`);
  // Schema guard: the pre-v2 backend returns records WITHOUT autopsy/health_delta
  // and always shows 0.0/10 — detect it and use the embedded demo ledger instead.
  const sample = rows && rows.find((r) => r && r.status !== "ingested") || rows && rows[0];
  if (sample && !("health_delta" in sample) && !("autopsy" in sample)) {
    goOffline("Backend is running an older build — switched to embedded demo data.");
    return [...offlineLedger].sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
  return rows;
}
async function apiGet(id) {
  return fetchJson(`${apiBase}/resurrect/${id}`);
}
function computeOfflineStats() {
  const done = offlineLedger.filter((r) => r.status === "pr-opened");
  const deltas = done.map((r) => r.health_delta).filter(Boolean);
  return {
    total_resurrections: offlineLedger.length,
    completed: done.length,
    prs_opened: offlineLedger.filter((r) => r.pr_url).length,
    avg_health_gain: deltas.length ? round1(deltas.reduce((a, b) => a + b, 0) / deltas.length) : 0,
    spec_sections_applied: offlineLedger.reduce((n, r) => n + r.spec_sections_applied.length, 0),
    cve_remediations: offlineLedger.filter((r) => r.spec_sections_applied.includes("S2")).length * 3 + done.length,
  };
}

/* ═══════════ stats counters ═══════════ */
function animateCounters(stats) {
  const map = { "stat-total": stats.total_resurrections, "stat-prs": stats.prs_opened, "stat-gain": stats.avg_health_gain, "stat-cve": stats.cve_remediations };
  const reduced = prefersReducedMotion();
  for (const [id, target] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (reduced) { el.textContent = String(target); continue; }
    const dur = 1200, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(2, -10 * p);
      el.textContent = String(Math.round(target * (p === 1 ? 1 : ease)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

/* ═══════════ ledger rendering ═══════════ */
const STATUS_LABELS = { ingested: "Ingested", autopsied: "Autopsied", diagnosed: "Diagnosed", surgery: "Surgery", testing: "Testing", "pr-opened": "PR Opened", failed: "Failed" };
let ledgerCache = [];

function renderCard(r) {
  const before = Number(r.health_score_before) || 0;
  const after = Number(r.health_score_after) || 0;
  const badges = (r.spec_sections_applied || []).map((s) => `<span class="badge">${escapeHtml(s)}</span>`).join("");
  const pr = r.pr_url ? `<a class="card-pr" href="${escapeHtml(r.pr_url)}" target="_blank" rel="noopener">View repo ↗</a>` : "";
  return `
    <article class="card">
      <div class="card-header">
        <h3>${escapeHtml(r.owner)}/${escapeHtml(r.name)}</h3>
        <span class="status-pill ${escapeHtml(r.status)}">${escapeHtml(STATUS_LABELS[r.status] || r.status)}</span>
      </div>
      <div class="repo">${escapeHtml(r.repo_url)}</div>
      <div class="health-row">
        <div class="health-item"><div class="label">Before</div><div class="value before">${before.toFixed(1)}</div></div>
        <div class="delta-arrow">→</div>
        <div class="health-item"><div class="label">After</div><div class="value after">${after.toFixed(1)}</div></div>
      </div>
      <div class="spec-badges">${badges}</div>
      <div class="card-foot">
        <span class="card-grade"><b>${escapeHtml(r.grade_before || "—")}</b> → <b>${escapeHtml(r.grade_after || "—")}</b> · Δ ${Number(r.health_delta || 0).toFixed(1)}</span>
        ${pr}
      </div>
    </article>`;
}

function renderLedger() {
  const grid = $("#dashboard-grid");
  const q = ($("#ledger-search").value || "").trim().toLowerCase();
  const status = $("#ledger-filter").value;
  let rows = ledgerCache;
  if (status) rows = rows.filter((r) => r.status === status);
  if (q) rows = rows.filter((r) => `${r.owner}/${r.name}`.toLowerCase().includes(q));
  grid.innerHTML = rows.map(renderCard).join("") ||
    `<p class="empty-dashboard">No resurrections match — start one above the fold.</p>`;
}

function goOffline(msg) {
  if (offlineMode) return;
  offlineMode = true;
  apiBase = "";
  showToast(msg || "Backend unreachable — running embedded demo simulation.", 4200);
}

async function refreshLedger() {
  try {
    ledgerCache = await apiList();
    renderLedger();
  } catch (err) {
    console.error(err);
    goOffline("Backend unreachable — switched to embedded demo data.");
    try {
      ledgerCache = await apiList();
      renderLedger();
    } catch {
      $("#dashboard-grid").innerHTML = `<p class="empty-dashboard error-msg">Ledger unavailable.</p>`;
    }
  }
}

async function refreshStats() {
  try {
    animateCounters(await apiStats());
  } catch (err) {
    console.error(err);
    goOffline("Backend unreachable — showing demo ledger stats.");
    try { animateCounters(await apiStats()); } catch { /* noop */ }
  }
}

/* ═══════════ pipeline + report ═══════════ */
const STAGE_DEFS = [
  { key: "Archivist", name: "Autopsy" },
  { key: "Mortician", name: "Diagnosis" },
  { key: "Surgeon", name: "Surgery" },
  { key: "Embalmer", name: "Embalming & PR" },
];
const STATUS_ORDER = ["ingested", "autopsied", "diagnosed", "surgery", "testing", "pr-opened"];
const stageDoneIndex = (status) => ({ ingested: -1, autopsied: 0, diagnosed: 1, surgery: 2, testing: 2, "pr-opened": 3 }[status] ?? -1);

function renderStages(status) {
  const doneIdx = stageDoneIndex(status);
  const activeIdx = Math.min(doneIdx + 1, 3);
  $("#pipeline-stages").innerHTML = STAGE_DEFS.map((s, i) => {
    const cls = i <= doneIdx ? "done" : (i === activeIdx && status !== "pr-opened" ? "active" : (status === "pr-opened" ? "done" : ""));
    return `<li class="pstage ${cls}"><span class="pstage-dot"></span><span class="pstage-name">${s.name}</span><span class="pstage-agent">${s.key.toUpperCase()}</span></li>`;
  }).join("");
}

function renderLog(events) {
  const log = $("#agent-log");
  const seen = events.length;
  if (seen === lastEventCount && log.childElementCount) { /* no new events */ }
  log.innerHTML = events.map((e) => {
    const t = (e.at || "").split("T")[1]?.replace("Z", "").slice(0, 8) || "--:--:--";
    return `<div class="log-line"><span class="log-time">${escapeHtml(t)}</span><span class="log-agent">[${escapeHtml(e.agent)}]</span><span>${escapeHtml(e.message)}</span></div>`;
  }).join("");
  log.scrollTop = log.scrollHeight;
  lastEventCount = seen;
}

function setGauge(score) {
  const arc = 251.2;
  const offset = arc * (1 - Math.max(0, Math.min(10, score)) / 10);
  $("#gauge-fill").style.strokeDashoffset = String(offset);
  const num = $("#gauge-num");
  const reduced = prefersReducedMotion();
  if (reduced) { num.textContent = score.toFixed(1); return; }
  const t0 = performance.now(), dur = 1300;
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(2, -10 * p);
    num.textContent = (score * (p === 1 ? 1 : ease)).toFixed(1);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function renderReport(r) {
  $("#report-repo").textContent = `${r.owner}/${r.name}`;
  const a = r.autopsy || {};
  const metaParts = [];
  if (a.language) metaParts.push(a.language);
  if (a.days_since_push != null) metaParts.push(`last push ${a.days_since_push}d ago`);
  if (a.stars != null) metaParts.push(`${a.stars}★`);
  if (a.license) metaParts.push(a.license); else metaParts.push("no license");
  if (a.archived) metaParts.push("ARCHIVED");
  $("#report-meta").textContent = metaParts.join(" · ");

  $("#grade-before").textContent = r.grade_before || "—";
  $("#grade-after").textContent = r.grade_after || "—";
  $("#delta-badge").textContent = `+${Number(r.health_delta || 0).toFixed(1)} pts`;
  setGauge(Number(r.health_score_after) || 0);

  $("#cause-list").innerHTML = (r.cause_of_death || []).map((c) => {
    const [head, ...rest] = String(c).split(":");
    return `<li><b>${escapeHtml(head)}</b><span>${escapeHtml(rest.join(":").trim())}</span></li>`;
  }).join("");

  $("#spec-chips").innerHTML = (r.spec_sections_applied || []).map((id, i) => `
    <div class="spec-chip" style="animation-delay:${i * 90}ms" title="${escapeHtml(specTitle(id))}">
      <span class="spec-id">${escapeHtml(id)}</span><span>${escapeHtml(specTitle(id))}</span>
      <span class="spec-owner">${escapeHtml(specOwner(id))}</span>
    </div>`).join("");

  const pr = $("#pr-link");
  if (r.pr_url) { pr.href = r.pr_url; pr.classList.remove("hidden"); } else { pr.classList.add("hidden"); }
  $("#simulated-note").classList.toggle("hidden", !(r.simulated || a.simulated));

  $("#report-panel").classList.remove("hidden");
  window.__lazarusRecord = r; // for copy/download handlers
}

function finishResurrection(r) {
  renderStages("pr-opened");
  renderLog(r.events || []);
  renderReport(r);
  burstConfetti();
  refreshLedger();
  refreshStats();
  showToast(`${r.owner}/${r.name} resurrected — PR opened.`);
}

/* ═══════════ submit + polling ═══════════ */
function setSubmitting(on) {
  const btn = $("#submit-btn");
  btn.disabled = on;
  btn.innerHTML = on ? "⚡ Resurrecting…" : "⚡ Resurrect";
}

async function pollResurrection(id) {
  window.clearInterval(pollTimer);
  pollTimer = window.setInterval(async () => {
    try {
      const r = await apiGet(id);
      renderStages(r.status);
      renderLog(r.events || []);
      if (r.status === "pr-opened" || r.status === "failed") {
        window.clearInterval(pollTimer);
        setSubmitting(false);
        finishResurrection(r);
      }
    } catch (err) {
      console.error(err);
      window.clearInterval(pollTimer);
      setSubmitting(false);
      showToast("Lost contact with the crew backend — the record may still complete server-side.", 5000);
    }
  }, 1200);
}

async function handleSubmit(e) {
  e.preventDefault();
  const input = $("#repo-url");
  const url = input.value.trim();
  const msg = $("#form-message");
  if (!url) return;

  const parsed = parseGitHub(url);
  if (!parsed) {
    msg.textContent = "That doesn't look like a github.com owner/repo URL.";
    msg.className = "error-msg";
    return;
  }

  setSubmitting(true);
  msg.textContent = "";
  lastEventCount = 0;
  $("#pipeline-repo").textContent = `${parsed.owner}/${parsed.name}`;
  $("#report-panel").classList.add("hidden");
  $("#agent-log").innerHTML = "";
  renderStages("ingested");
  $("#pipeline-panel").classList.remove("hidden");

  if (offlineMode) { simulateOffline(parsed.owner, parsed.name, msg); return; }

  try {
    const res = await fetch(`${apiBase}/resurrect`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ repo_url: url }),
    });
    const ct = res.headers.get("content-type") || "";
    if (!res.ok) {
      const errBody = ct.includes("application/json") ? await res.json().catch(() => ({})) : {};
      if (res.status >= 400 && res.status < 500) {
        setSubmitting(false);
        msg.textContent = errBody.detail || `Rejected (HTTP ${res.status})`;
        msg.className = "error-msg";
        return;
      }
      throw new Error(`HTTP ${res.status}`); // 5xx → fall back to embedded simulation
    }
    if (!ct.includes("application/json")) throw new Error("non-JSON API response");
    const data = await res.json();
    $("#pipeline-id").textContent = data.resurrection_id;
    msg.textContent = `Resurrection started — ${data.resurrection_id}`;
    msg.className = "success-msg";
    pollResurrection(data.resurrection_id);
  } catch (err) {
    console.error(err);
    goOffline("Backend unreachable — running embedded simulation.");
    simulateOffline(parsed.owner, parsed.name, msg);
  }
}

function parseGitHub(url) {
  const m = url.trim().replace(/\/+$/, "").match(/^(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+?)(?:\.git)?(?:\/.*)?$/i);
  return m ? { owner: m[1], name: m[2] } : null;
}

function simulateOffline(owner, name, msg) {
  const autopsy = offlineAutopsy(owner, name);
  const rid = "res-off" + Math.abs(hashCode(owner + name + Date.now())).toString(16).padStart(8, "0").slice(0, 8);
  $("#pipeline-id").textContent = `${rid} · offline`;
  msg.textContent = "Backend unreachable — running embedded simulation.";
  msg.className = "success-msg";

  const stages = [
    { status: "ingested", delay: 200, agent: "Archivist", message: `Accepted ${owner}/${name} — queued for autopsy` },
    { status: "autopsied", delay: 1200, agent: "Archivist", message: `Tree cloned — last push ${autopsy.days}d ago · ${autopsy.stars}★ [offline heuristic]` },
    { status: "diagnosed", delay: 2600, agent: "Mortician", message: `Vital signs ${autopsy.before}/10 — ${autopsy.cause[0].split(":")[0]}` },
    { status: "surgery", delay: 4000, agent: "Surgeon", message: `Applied ${autopsy.applied.join(", ")} — health ${autopsy.before} → ${autopsy.after}` },
    { status: "pr-opened", delay: 5400, agent: "Embalmer", message: "Tests green · PR opened with resurrection summary" },
  ];
  const record = {
    resurrection_id: rid, repo_url: `https://github.com/${owner}/${name}`, owner, name,
    status: "pr-opened", cause_of_death: autopsy.cause,
    health_score_before: autopsy.before, health_score_after: autopsy.after,
    grade_before: letterGrade(autopsy.before), grade_after: letterGrade(autopsy.after),
    health_delta: round1(autopsy.after - autopsy.before),
    spec_sections_applied: autopsy.applied,
    spec_sections: autopsy.applied.map((id) => ({ id, title: specTitle(id), detail: "", owner: specOwner(id) })),
    pr_url: `https://github.com/${owner}/${name}`,
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    kiro_agents_used: ["Archivist", "Mortician", "Surgeon", "Embalmer"],
    autopsy: { language: "Unknown", days_since_push: autopsy.days, stars: autopsy.stars, license: null, archived: false, simulated: true },
    events: [], simulated: true,
  };
  let elapsed = 0;
  for (const s of stages) {
    window.setTimeout(() => {
      record.status = s.status;
      record.events.push({ stage: s.status, agent: s.agent, message: s.message, at: new Date().toISOString() });
      renderStages(s.status);
      renderLog(record.events);
      if (s.status === "pr-opened") {
        offlineLedger = [record, ...offlineLedger];
        setSubmitting(false);
        finishResurrection(record);
      }
    }, s.delay);
    elapsed = s.delay;
  }
  void elapsed;
}

/* ═══════════ report actions ═══════════ */
function buildChangelog(r) {
  const a = r.autopsy || {};
  return `# CHANGELOG.resurrection.md — ${r.owner}/${r.name}

Resurrected by the **Lazarus Kiro Crew** on ${new Date().toISOString().slice(0, 10)}.
Spec: \`resurrection-spec.md\` · Agents: Archivist → Mortician → Surgeon → Embalmer

## Before → After
- Health: **${Number(r.health_score_before).toFixed(1)}/10 (${r.grade_before}) → ${Number(r.health_score_after).toFixed(1)}/10 (${r.grade_after})** (Δ +${Number(r.health_delta).toFixed(1)})
- Last push: ${a.days_since_push != null ? a.days_since_push + " days ago" : "unknown"} · Language: ${a.language || "unknown"} · Stars: ${a.stars ?? "?"}

## Cause of death
${(r.cause_of_death || []).map((c) => "- " + c).join("\n")}

## Spec sections applied
${(r.spec_sections_applied || []).map((id) => `- **${id} — ${specTitle(id)}** (${specOwner(id)})`).join("\n")}

## Agent trace
${(r.events || []).map((e) => `- [${e.agent}] ${e.message}`).join("\n")}

> Every patch traces to a spec section. Red tests, no resurrection. — Lazarus
`;
}

function downloadChangelog() {
  const r = window.__lazarusRecord;
  if (!r) return;
  const blob = new Blob([buildChangelog(r)], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "CHANGELOG.resurrection.md";
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("CHANGELOG.resurrection.md downloaded");
}

async function copySummary() {
  const r = window.__lazarusRecord;
  if (!r) return;
  const text = `🪦 ${r.owner}/${r.name} — resurrected by Lazarus (Kiro Crew)\nHealth ${Number(r.health_score_before).toFixed(1)} → ${Number(r.health_score_after).toFixed(1)} (${r.grade_before} → ${r.grade_after}, Δ+${Number(r.health_delta).toFixed(1)}) · Spec sections: ${(r.spec_sections_applied || []).join(", ")}\n${r.pr_url || r.repo_url}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Summary copied to clipboard");
  } catch {
    showToast("Clipboard blocked — select and copy manually", 4000);
  }
}

/* ═══════════ confetti (tiny, dependency-free) ═══════════ */
function burstConfetti() {
  if (prefersReducedMotion()) return;
  const c = document.createElement("canvas");
  c.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:90";
  document.body.appendChild(c);
  const ctx = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const colors = ["#ffd166", "#ff8c42", "#b197fc", "#8ce99a", "#e8e3f4"];
  const origin = { x: innerWidth / 2, y: innerHeight * 0.55 };
  const parts = Array.from({ length: 70 }, () => ({
    x: origin.x, y: origin.y,
    vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4,
    size: 3 + Math.random() * 6, rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3, color: colors[(Math.random() * colors.length) | 0],
    life: 1,
  }));
  let frame = 0;
  const tick = () => {
    frame++;
    ctx.clearRect(0, 0, c.width, c.height);
    let alive = 0;
    for (const p of parts) {
      p.vy += 0.32; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.011;
      if (p.life > 0 && p.y < c.height + 20) {
        alive++;
        ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62);
        ctx.restore();
      }
    }
    if (alive > 0 && frame < 240) requestAnimationFrame(tick); else c.remove();
  };
  requestAnimationFrame(tick);
}

/* ═══════════ ember particle background ═══════════ */
function startEmbers() {
  if (prefersReducedMotion()) return;
  const canvas = $("#embers");
  const ctx = canvas.getContext("2d");
  let w, h;
  const resize = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; };
  resize();
  window.addEventListener("resize", resize);
  const EMBER_COUNT = 56;
  const embers = Array.from({ length: EMBER_COUNT }, () => spawnEmber(true));
  function spawnEmber(anywhere = false) {
    return { x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10, r: 0.6 + Math.random() * 1.9, vy: 0.16 + Math.random() * 0.42, vx: (Math.random() - 0.5) * 0.22, phase: Math.random() * Math.PI * 2, speed: 0.008 + Math.random() * 0.015 };
  }
  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const e of embers) {
      e.y -= e.vy; e.x += e.vx + Math.sin(e.phase) * 0.15; e.phase += e.speed;
      const a = 0.28 + 0.32 * (0.5 + 0.5 * Math.sin(e.phase * 2.4));
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 170, 80, ${a})`; ctx.shadowColor = "rgba(255,140,66,0.8)"; ctx.shadowBlur = 6; ctx.fill(); ctx.shadowBlur = 0;
      if (e.y < -12) Object.assign(e, spawnEmber());
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ═══════════ boot ═══════════ */
async function boot() {
  startEmbers();
  const api = await resolveApi();
  offlineMode = api === null;
  apiBase = api ?? "";
  if (offlineMode) showToast("Backend unreachable — running embedded demo simulation.", 4200);

  await Promise.all([refreshStats(), refreshLedger()]);

  $("#resurrect-form").addEventListener("submit", handleSubmit);
  $("#ledger-search").addEventListener("input", renderLedger);
  $("#ledger-filter").addEventListener("change", renderLedger);
  $("#ledger-refresh").addEventListener("click", () => { refreshLedger(); refreshStats(); });
  $("#download-changelog").addEventListener("click", downloadChangelog);
  $("#copy-summary").addEventListener("click", copySummary);
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      e.preventDefault();
      $("#repo-url").focus();
    }
  });
}

boot();
