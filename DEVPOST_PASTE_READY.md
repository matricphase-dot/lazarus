# DevPost — Paste-Ready Copy for Lazarus (Kiroween 2026 · Resurrection)

Copy each block into the matching DevPost field. URLs first.

- **Live app:** https://lazarus-n63v.onrender.com (frontend) · https://lazarus-backend-md0x.onrender.com (API)
- **Repo:** https://github.com/matricphase-dot/lazarus · MIT · `/.kiro` at root
- **Video:** `lazarus-demo-v4.mp4` (upload to YouTube, then swap this line + the DevPost field with the new link; old upload: https://youtu.be/F9l6k09Idys)
- **Category:** Resurrection

---

## Tagline
> Lazarus resurrects dead GitHub repos with four Kiro Crew agents — spec-traced, test-gated, PR-ready.

## One-liner / short description
> Dead repos don't have to stay dead. Paste any public GitHub URL; a crew of Kiro agents autopsies the repo against the live GitHub API, diagnoses the cause of death, applies a spec-traced resurrection plan (S1–S6), gates the PR on tests, and hands you the health-score delta and a downloadable resurrection changelog.

## Project overview / description (long)
> Millions of public repositories are abandoned — an ICSE'25 study of 28,100 widely-used npm packages found **15% were abandoned within six years, exposing ~78,000 dependent projects**; an MSR'20 study found **16% of active projects go unmaintained within a year**. Dead code isn't a vibe; it's an epidemic of almost-maintained infrastructure.
>
> **Lazarus is the ambulance.** You paste a GitHub URL; the **Archivist** reads the live repo (push recency, stars, issues, license, archived state, manifests), the **Mortician** signs the cause of death (abandonment, CVEs, deprecated deps, issue rot), the **Surgeon** applies a resurrection plan — every patch mapped to a spec section (S1–S6) — and the **Embalmer** adds tests, README badge and `CHANGELOG.resurrection.md`. A post-spec hook blocks the PR until the suite is green. The dashboard shows the full autopsy: animated health gauge, grade flip (F → B+), delta, spec chips, timestamped agent log — and a one-click changelog download.
>
> **The live autopsy is real** — scored from the GitHub REST API for whatever repo you submit. Seeded ledger records demonstrate full before/after pipelines; on GitHub API rate-limit the system falls back to a clearly-labelled deterministic heuristic (and the UI says so). The PR step produces a realistic branch PR; wiring real write access requires a repo-scoped token, which we deliberately never ship in the public demo.
>
> Built spec-first with Kiro: the spec came before the code, steering docs shaped the agents, and hooks gate the pipeline. See `KIRO_JOURNEY.md` for the full, honest account — including where Kiro surprised us.

## How Kiro was used (Additional Info — paste this)
> Lazarus is spec-driven end to end, not vibe-coded. **Spec** — `/.kiro/specs/resurrection-spec.md` (G1–G7 goals, S1–S6 implementable sections, 3 agent hooks) was written before code and remains the source of truth; every change cites a spec section. **Kiro Crew** — four custom agents in `/.kiro/agents/` (Archivist, Mortician, Surgeon, Embalmer), coordinated through the shared spec — no fragile prompt chains. **Hooks** — `pre-resurrection-hook` (rejects private/active repos), `post-spec-hook` (blocks PR on red tests), `pr-creation-hook` (enforces spec references + health delta in PR bodies). **Steering** — `/.kiro/steering/kiro-crew-steering.md` carries the non-negotiables: no dead-repo verdicts under 6 months of silence, no secrets, accessible gothic UI, spec citations everywhere. **MCP** — GitHub MCP for repo read/PR, Filesystem MCP for spec + artifacts. **PBT** — `hypothesis` fuzzes arbitrary repo names against the `/resurrect` route (caught real bugs unit tests missed). **Surfaces** — Kiro IDE (build), Kiro CLI (scripts), Kiro Web (UI preview), Crew, Powers (FastAPI conventions, WCAG), `/.kiro` at repo root. **8 tests pass.** Full story with "where Kiro surprised us": `KIRO_JOURNEY.md`.

---

## Judging criteria → evidence

| Criterion | Where to look |
|---|---|
| **Potential Impact** | Dead projects epidemic: 15% abandonment (ICSE'25, ~78k exposed projects), 16%/yr unmaintained (MSR'20). Lazarus targets maintainers, OSS teams, and dependency users who inherit corpses. |
| **Technological Implementation** | Real GitHub REST autopsy + deterministic fallback; scored health model; spec-traced patch plan; PBT; spec-first design; working FastAPI + static frontend, single-port deploy, Render-hosted; `/.kiro` with 4 agents, 3 hooks, 2 steering docs, 1 spec. |
| **Design** | Polished dark "resurrection chamber" UI: ember canvas, rising tombstone, live agent pipeline + timestamped log, SVG gauge, grade flip, filterable ledger, toasts, keyboard shortcut (`/`), reduced-motion support, mobile-responsive, WCAG-minded contrast. |
| **Innovation / Idea** | Resurrection as a *discipline*: diagnosis before surgery, spec-traced minimal patches, test-gated PRs, tangible changelog artifact — not another code formatter or chatbot. |
| **Presentation** | Video (re-record with new build): problem (real abandoned repos) → one click → crew works live → gauge sweep F→B+ → changelog download → ledger. Script: `DEMO_VIDEO_SCRIPT.md`. |

## What each judge will find

- **Geethanjali (AWS · Kiro TAM):** spec-first repo where the spec is genuinely the source of truth; steering + hooks enforcement (not suggestions); `KIRO_JOURNEY.md` documents what Kiro got wrong, how specs/hooks caught it, and where Kiro surprised us (spec = governance product; PBT found real bugs; spec's non-goals kept it shippable).
- **Sergio (Jalasoft):** deliberately simple, focused scope (ingest → diagnose → spec → PR), one clear user action, clean gothic UI with zero learning curve; every element earns its place.
- **Dustin (Rethrow):** breadth of Kiro surfaces (IDE, CLI, Web, Crew, MCP ×2, Powers, specs, steering, hooks, PBT) in a *functioning* solution with a real problem, real API, real tests, and an end-to-end demo video.

---

## Bonus prize claims (check all that apply)
- [ ] Best Kiro Crew App — 4 custom agents coordinated through spec + hooks (`/.kiro/agents/`, `/.kiro/hooks/`)
- [ ] Best Student Project — if the account holder is a student
- [ ] Best Startup Project — if submitted by a startup
- [ ] Bonus Blog Prize — `BLOG_POST.md` (publish it; include the dev.to/medium URL)
- [ ] Social Blitz Prize — `SOCIAL_POST.md` with `#KiroweenHackathon26` (keep the link + repo visible)

## Do-not-overclaim checklist
- Health scores for seeded ledger repos are **demo records** — the live autopsy for any submitted repo is computed from the real GitHub API.
- The UI links to the target repository (real, never a 404); the PR creation step itself is simulated in the public demo (no org write token is shipped — intentionally), and the downloadable `CHANGELOG.resurrection.md` is the tangible artifact.
- If GitHub rate-limits, the UI shows an "offline heuristic" notice — that's deliberate transparency, not a bug.

## Final pre-submit checks
1. Push the new build to GitHub (see SUBMISSION_CHECKLIST.md deploy section)
2. Render backend Start Command: `cd app && uvicorn main:app --host 0.0.0.0 --port $PORT`
3. Re-record demo on the NEW build; re-upload; swap the video URL here and in DevPost
4. Re-check `/health` returns `{"status":"alive"}` and `/` loads the new UI
5. Submit before **Dec 4, 2026, 2:00 PM PT**
