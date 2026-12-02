# Lazarus — Resurrect Dead Code with Kiro Crew

[![CI](https://github.com/matricphase-dot/lazarus/actions/workflows/ci.yml/badge.svg)](https://github.com/matricphase-dot/lazarus/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Kiroween 2026](https://img.shields.io/badge/Kiroween_2026-Resurrection-ff8c42.svg)](https://devpost.com/submit-to/31667-kiroween-2026)
[![Built with Kiro](https://img.shields.io/badge/Built_with-Kiro%20Crew-ffd166.svg)](https://kiro.dev)

**Kiroween 2026 • Resurrection Category**  
Bring your favorite dead technology back to life.

Lazarus is a working software application that resurrects abandoned, "dead" GitHub repositories using Kiro (IDE, CLI, Web, and Kiro Crew). Submit a URL to a dead repo, and a crew of Kiro agents analyzes it, writes a resurrection spec, modernizes the code, and opens a pull request — all while you watch on a haunted, polished dashboard.

> Built during the Kiroween 2026 Submission Period (Oct 30 – Dec 4, 2026).  
> New project. Built with Kiro. Open source (MIT).

## 🎃 What It Does

1. **Ingest** — Paste a public GitHub repo URL that appears abandoned (no recent commits, outdated dependencies, open issues).
2. **Autopsy** — Kiro Crew agents (Archivist, Mortician, Surgeon, Embalmer) perform a multi-agent post-mortem: read the code, dependency tree, open issues, and README to determine cause of death.
3. **Spec-Driven Resurrection Plan** — The crew writes a Kiro spec (`/.kiro/specs/`) describing exactly what to fix: dependency upgrades, security patches, API migrations, test scaffolding.
4. **Surgery** — Agents apply the spec, run tests via agent hooks, and push a modernization branch with a pull request back to the original repo.
5. **Dashboard** — A live, gothic-polished UI shows resurrection progress, before/after health scores, and the generated PR diff.

## 🛠 Tech Stack

- **Kiro IDE / CLI / Web** — Primary development environment. Every feature was spec-driven in Kiro.
- **Kiro Crew** — Multi-agent orchestration (see `/.kiro/agents/`).
- **Agent Hooks** — Automate test runs and PR creation on spec approval (see `/.kiro/hooks/`).
- **Steering Docs** — Guide Kiro's responses throughout the build (see `/.kiro/steering/`).
- **MCP** — GitHub MCP server for repo read/write; Filesystem MCP for local spec/artifact management.
- **Backend:** Python + FastAPI — live GitHub REST autopsies (unauthenticated, public data), deterministic heuristic fallback, resurrection ledger + `/stats`
- **Frontend:** Vanilla JS + HTML/CSS (no build step) — animated pipeline, SVG health gauge, ember particle canvas, offline demo simulation with zero backend
- **License:** MIT (visible in GitHub About section)

## 💥 The Problem (why this matters)

An ICSE'25 study of 28,100 widely-used npm packages found **15% were abandoned within six years, exposing ~78,000 dependent GitHub projects** ([paper](https://www.cs.cmu.edu/~ckaestne/pdf/icse25_abandonment.pdf)). An MSR'20 study found **16% of active projects become unmaintained within a year** ([paper](https://arxiv.org/html/2003.04755)). GitHub keeps the fossils forever — so we built an ambulance with specs and agent hooks.

## ✨ Highlights

- **Real autopsies, not mocks** — the background pipeline queries the GitHub API (push recency, stars, issues, license, archived flag, dependency manifests) and derives a genuine health score, cause-of-death list, and spec plan. If GitHub is unreachable or rate-limited, a deterministic heuristic takes over and the UI says so.
- **Watch the crew work** — animated 4-agent pipeline (Archivist → Mortician → Surgeon → Embalmer) with a live, timestamped agent log.
- **Autopsy report** — animated SVG health gauge, grade (F → B+), `+N pts` delta, cause-of-death chips, spec section chips (S1–S6) with agent owners.
- **Tangible artifacts** — one-click `CHANGELOG.resurrection.md` download and a copy-to-clipboard resurrection summary.
- **The Ledger** — every resurrection listed with before/after scores, grade transitions, spec badges, and PR links; searchable and filterable.
- **Honest by design** — the autopsy is real GitHub data; PR creation is openly simulated in the public demo (no write-tokens in a public app), and the downloadable `CHANGELOG.resurrection.md` is the tangible proof artifact.
- **Offline resilience** — if the API can't be reached (static host, cold-start, rate limit), the UI falls back to a fully client-side simulation so the demo never dead-ends.
- **Ledger stats bar** — animated counters fed by `/stats` (resurrections run, PRs opened, avg health gained, CVE remediations).

## 📸 Screenshots

| | |
|---|---|
| ![Hero — Dead repos don't have to stay dead](docs/screenshots/01-hero.png) | ![Live resurrection pipeline with streaming agent log](docs/screenshots/02-pipeline.png) |
| ![Autopsy report — gauge sweep, grade F to B+](docs/screenshots/03-autopsy-report.png) | ![Resurrection ledger with searchable history](docs/screenshots/04-ledger.png) |

## 📁 Repository Structure

```
lazarus/
├── .kiro/                          # REQUIRED by Kiroween rules
│   ├── specs/                      # Spec-driven development artifacts
│   ├── hooks/                      # Agent hooks (automation)
│   ├── steering/                   # Steering documents for Kiro
│   └── agents/                     # Kiro Crew agent definitions
├── app/                            # FastAPI backend
├── frontend/                       # Deployable static UI
├── README.md
├── LICENSE
├── .gitignore
├── requirements.txt
└── DEMO_VIDEO_SCRIPT.md
```

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/matricphase-dot/lazarus.git
cd lazarus

# Backend (also serves the frontend on the same port)
cd app
pip install -r requirements.txt
uvicorn main:app --reload
```

Open `http://127.0.0.1:8000/`, paste a dead GitHub repo URL, and watch Lazarus resurrect it.
(Frontend-only static hosting also works — see Deploy below.)

## 🧪 Tests

```bash
cd app
pip install -r requirements-dev.txt
pytest tests/ -v
```

Property-based tests (`hypothesis`) fuzz arbitrary GitHub owner/repo names against the `/resurrect` route; unit tests cover the autopsy → diagnosis → surgery → PR pipeline end-to-end.

## ☁️ Deploy (Render)

**Backend** (Web Service, root = repo):
- Build Command: `pip install --no-cache-dir -r app/requirements.txt`
- Start Command: `cd app && uvicorn main:app --host 0.0.0.0 --port $PORT`

**Frontend** (Static Site, root = `frontend`):
- No build command needed; publish directory `frontend`
- The UI auto-detects the API: same-origin (if the backend serves it) → the public Render backend URL → embedded offline simulation

## 🧠 How Kiro Was Used (Judging Write-Up)

### Kiro IDE, CLI, Web & Crew
The entire project was developed in **Kiro IDE**. We used **Kiro Crew** with four custom agents:
- **Archivist** — Ingests repo metadata, README, dependency files.
- **Mortician** — Determines cause of death (deprecated deps, CVEs, broken APIs).
- **Surgeon** — Writes code patches and modernization diffs.
- **Embalmer** — Preserves the original spirit while adding tests and docs.

Agents were tried in Kiro IDE (spec-driven) and Kiro Web (dashboard preview). Crew coordination happened through shared specs in `/.kiro/specs/`.

### Custom Agents
All four agents are defined in `/.kiro/agents/` with steering from `/.kiro/steering/`. They differ by role: Archivist reads, Mortician diagnoses, Surgeon operates, Embalmer documents. They communicate through the shared resurrection spec, not via fragile prompt chaining.

### Agent Hooks
- `pre-resurrection hook`: Validates the target repo is public and appears abandoned before any work begins.
- `post-spec hook`: Runs the test suite on the modernization branch; blocks PR creation if tests fail.
- `pr-creation hook`: Formats the PR body with resurrection summary, health-score delta, and Kiro attribution.

### Spec-Driven Development
We wrote the spec first (`/.kiro/specs/resurrection-spec.md`), then had Kiro implement against it. This replaced "vibe coding" — every change traces to a spec section, and agents self-correct by re-reading the spec before editing.

### Steering Docs
`/.kiro/steering/kiro-crew-steering.md` enforces: no secret keys in code, all PRs must reference the spec, all user-facing text must be gothic-themed but accessible, and every agent response must cite which spec section it implements.

### MCP
Connected the **GitHub MCP server** so agents can read repo trees, read file contents, create branches, and open PRs without leaving Kiro. Also used **Filesystem MCP** to read/write spec and artifact files locally.

> The full, honest journey — where Kiro surprised us and what the spec caught — is in [KIRO_JOURNEY.md](KIRO_JOURNEY.md). Devpost copy mapped to the judging criteria lives in [DEVPOST_PASTE_READY.md](DEVPOST_PASTE_READY.md).

### Property-Based Testing (PBT)
Used PBT (via `hypothesis`) to generate arbitrary repo shapes and confirm the Mortician agent consistently classifies "dead" vs "active" repos — catching edge cases unit tests missed (e.g., repos with only dependabot commits).

### Kiro Powers
Leveraged Kiro's bundled best-practices powers for Python project structure, FastAPI route conventions, and frontend accessibility (WCAG contrast ratios for the gothic theme).

## 🎯 Categories & Bonus Prizes

- **Primary:** Resurrection (dead tech = abandoned GitHub repos / dead code)
- **Bonus Blog Prize:** See `BLOG_POST.md` (publish during Submission Period)
- **Social Blitz Prize:** See `SOCIAL_POST.md` (post with `#KiroweenHackathon26`)
- **Best Demo:** Demo video script in `DEMO_VIDEO_SCRIPT.md` (under 3 minutes)

## 📚 Submission Docs

- **`KIRO_JOURNEY.md`** — the honest account of how Kiro built this (specs, steering, hooks, PBT, and where Kiro surprised us)
- **`DEVPOST_PASTE_READY.md`** — ready-to-paste DevPost copy mapped to the official judging criteria
- **`DEMO_VIDEO_SCRIPT.md`** — 3-minute recording script for the new build
- `SUBMISSION_CHECKLIST.md` — Devpost requirement checklist

## 📄 License

MIT License. See `LICENSE`.

---

**Lazarus — Resurrect Dead Code**  
Deadline: Friday, December 4, 2026 at 2:00 PM Pacific Time.
