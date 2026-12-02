# Kiroween 2026 Submission Checklist

**Project:** Lazarus  
**Category:** Resurrection  
**Deadline:** Friday, December 4, 2026 at 2:00 PM Pacific Time

---

## Before You Build ✅

- [ ] Read the Official Rules (Devpost Rules tab)
- [ ] Joined the Kiro Discord (#kiroween-hackathon)
- [ ] Team of up to 3 members confirmed
- [ ] Project is NEW (started after Oct 30, 2026) — not a Kiroween 2025 project
- [ ] Requested Kiro credits (Resources tab, if needed)

---

## Build Requirements ✅

- [ ] Working software application using Kiro (IDE, CLI, Web, and/or Kiro Crew)
- [ ] Uses Kiro meaningfully (Crew agents, hooks, specs, steering, MCP, powers — documented in write-up)
- [ ] Public GitHub repository (NOT GitLab or BitBucket)
- [ ] Repo contains ALL source code, assets, and instructions
- [ ] Open source license file (MIT) — detectable in GitHub About section
- [ ] `/.kiro` directory at repo root (specs, hooks, steering present)
- [ ] `/.kiro` NOT added to `.gitignore` (disqualifying if ignored)
- [ ] URL to working app(s) ready
- [ ] Login credentials + instructions prepared (if app needs auth)

---

## Submission Form ✅

- [ ] Selected category: Resurrection
- [ ] Selected Bonus Prizes (e.g., Bonus Blog, Social Blitz, Best Demo)
- [ ] Public GitHub URL entered
- [ ] Working app URL entered
- [ ] Text description of features/functionality written
- [ ] Demo video uploaded to YouTube (public, under 3 minutes)
- [ ] No third-party trademarks/copyrighted music (unless permitted)
- [ ] Write-up on how Kiro was used completed (IDE/CLI/Web/Crew, agents, hooks, specs, steering, MCP, PBT, powers)
- [ ] Bonus requirements met (LinkedIn, student emails, blog URL, social URL, etc.)

---

## Bonus Prizes We're Targeting ✅

- [ ] **Best Demo** — automatic consideration; demo video is strong
- [ ] **Bonus Blog Prize** — `BLOG_POST.md` drafted; publish on third-party platform during Submission Period, mention Kiroween 2026, add URL to submission
- [ ] **Social Blitz Prize** — `SOCIAL_POST.md` drafted; post with `#KiroweenHackathon26` at the start during Submission Period, add URL to submission
- [ ] **Best Ghost of Kiroween Past** — only if registered for Kiroween 2025

---

## Final Review ✅

- [ ] Demo video under 3 minutes
- [ ] Demo shows the app working end-to-end
- [ ] Video uploaded to YouTube and public
- [ ] GitHub repo is public with MIT license visible in About
- [ ] `/.kiro` directory present and not gitignored
- [ ] All submission fields filled on Devpost before Dec 4, 2026 2:00 PM PT

---

**Lazarus — ready for submission.** 🪦


---

## Post-v2 Update (Dec 1, 2026)

- Backend target: FastAPI + uvicorn (see `render.yaml` blueprint)
- Render Start Command: `cd app && uvicorn main:app --host 0.0.0.0 --port $PORT`
- Tests: `cd app && pip install -r requirements-dev.txt && pytest tests/ -q` → 8/8 pass (~1s)
- New docs: `KIRO_JOURNEY.md` (how Kiro was used), `DEVPOST_PASTE_READY.md` (ready-to-paste DevPost copy mapped to official criteria)
- New demo video: `lazarus-demo-v3.mp4` (72s, voiceover by project owner voice pick) — replaces previous YouTube upload
- Repo CI: `.github/workflows/ci.yml` (pytest on push)
