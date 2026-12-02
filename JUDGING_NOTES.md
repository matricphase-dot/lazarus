# Judging Notes — Lazarus for Kiroween 2026

**Purpose:** How this entry maps to the judging criteria and contest rules — the checklist we keep honest.

---

## 1. Category Choice: Resurrection

Why Resurrection over Frankenstein / Skeleton Crew / Costume Contest?

- **Clear narrative:** "Dead code comes back to life" fits the Halloween theme perfectly — memorable for judges.
- **Real impact:** Millions of abandoned repos solve real problems; judges score "Potential Impact" highly.
- **Kiro showcase:** Every Kiro feature has a natural home: Crew (agents), specs (resurrection plan), hooks (test + PR gates), steering (guardrails), MCP (GitHub read/write), PBT (mortician classification).
- **Demoable:** Before/after health score + live PR is a 3-minute demo dream.
- **Design:** Gothic UI doubles as "haunted interface" — could cross-pollinate Costume Contest voting even though we're in Resurrection.

## 2. Judging Criteria — How We Win Each

| Criterion | Our Tactic |
|-----------|------------|
| **Potential Impact** | Real problem (abandoned repos), measurable before/after health score, open-source output anyone can use. |
| **Technological Implementation** | Deep Kiro usage: Crew agents, spec-driven dev, hooks, steering, MCP, PBT. Document every feature in the write-up. |
| **Design** | Gothic-polished UI (dark theme, serif headings, accent color), WCAG AA contrast, keyboard nav, mobile responsive. |
| **Innovation/Idea** | Multi-agent resurrection pipeline is novel; spec-driven agent communication (files, not prompts) is unusual. |
| **Presentation** | 3-minute demo video with problem → product → Kiro under the hood → PR. Clear, memorable, themed. |

## 3. Kiro Write-Up — The Hidden Scorecard

Judges must understand **how effectively you used Kiro**. We cover every prompt from the rules:

- **Kiro IDE / CLI / Web / Crew:** Primary dev in IDE, crew orchestration, Web preview — state which was used for what.
- **Custom agents:** Archivist, Mortician, Surgeon, Embalmer — roles, inputs, outputs, impact.
- **Agent hooks:** pre-resurrection, post-spec, pr-creation — what they automated and how they improved the process.
- **Spec-driven development:** spec first, then implementation; contrast with vibe coding.
- **Steering docs:** `kiro-crew-steering.md` + `code-style.md`; strategy that made the biggest difference (no full-framework rewrites).
- **MCP:** GitHub MCP (read repos, open PRs) + Filesystem MCP (specs/artifacts).
- **PBT:** Hypothesis-based dead-vs-active classification — issues caught that unit tests missed.
- **Kiro powers:** Python/FastAPI best practices, frontend accessibility.

## 4. Bonus Prizes (Stackable)

An eligible project can win **one Overall OR one Category prize, PLUS any number of Bonus Prizes.**

- **Bonus Blog Prize (100 winners, 2,000 Kiro credits):** Publish `BLOG_POST.md` on a third-party platform during Submission Period; mention Kiroween 2026; add URL.
- **Social Blitz Prize (5 winners, 3-month Kiro Pro+):** Post with `#KiroweenHackathon26` at the start during Submission Period; add URL.
- **Best Demo ($1,000):** Automatic; our 3-minute video is built for this.
- **Best Ghost of Kiroween Past ($2,000):** Only if registered for Kiroween 2025.

## 5. Timeline (22 Days to Deadline)

| Date | Milestone |
|------|-----------|
| Nov 13 | Project scaffold complete (this repo) |
| Nov 15 | Wire backend to real GitHub MCP + Kiro Crew agents |
| Nov 20 | Frontend polished; gothic chamber UI finalized |
| Dec 1 | **Re-recorded demo video (v3, 72s) on the new build; 8/8 tests green; `KIRO_JOURNEY.md` + `DEVPOST_PASTE_READY.md` added** |
| Dec 3 | Final polish; verify `/.kiro` not gitignored; license visible; CI green |
| Dec 4, 2:00 PM PT | Submit on Devpost (submission editable until the deadline) |

## 6. Anti-Disqualification Checklist

- [ ] Project started after Oct 30, 2026 (new project only)
- [ ] GitHub repo is public (not GitLab/BitBucket)
- [ ] Open source license (MIT) visible in GitHub About
- [ ] `/.kiro` at repo root, NOT in `.gitignore`
- [ ] Demo video under 3 minutes, YouTube, public
- [ ] No copyrighted music / unpermitted trademarks
- [ ] Submission before Dec 4, 2026 2:00 PM PT

---

**Lazarus — professional resurrection tooling for abandoned code.** 🪦
