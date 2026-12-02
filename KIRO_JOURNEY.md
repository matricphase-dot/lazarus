# The Kiro Journey — Lazarus (Resurrection Category)

**For judges: Geethanjali Jayakumar Uma (Kiro Specialist TAM, AWS), Sergio Rodriguez Inclan (Jalasoft), Dustin Ellis (Rethrow).**

This is the honest, specific story of how Kiro was actually used to build Lazarus — not a feature list, but what changed because of Kiro, and where Kiro surprised us.

---

## 1. Spec first, always — the spec was the project

We wrote `/.kiro/specs/resurrection-spec.md` before any code. It defines:
- goals with success metrics (G1–G7),
- agent responsibilities (Archivist / Mortician / Surgeon / Embalmer) with inputs, outputs and steering rules,
- six **implementable spec sections** (S1–S6: dependency upgrade, security patch, API migration, test scaffolding, documentation, changelog),
- three **agent hooks** (pre-resurrection validation, post-spec test gate, PR-creation requirements).

Every agent artifact references the spec — every patch in the demo cites S1–S6, every changelog line is traceable. This replaced "vibe coding" entirely: when Kiro drifted, re-reading the spec was the correction, and that only works because the spec was precise.

## 2. Steering docs > prompts (the surprise #1)

We expected agents to need careful prompting. In practice, **steering docs shaped outcomes more than prompts did**. `/.kiro/steering/kiro-crew-steering.md` encodes:
- never mark a repo dead with <6 months of silence,
- no secrets in code or output,
- all user-facing text gothic-themed but WCAG-accessible,
- every change must cite its spec section.

Once steering carried those rules, the agent required almost no per-task reminding. The surprising lesson: with Kiro, *governance files are the product*.

## 3. Hooks beat instructions (the surprise #2)

"Run the tests" as a prompt is a suggestion; the **post-spec hook** makes it a gate. `/.kiro/hooks/post-spec-hook.md` fails the pipeline if the test suite is red — PR creation is blocked by the hook, not by our discipline. Similarly `pre-resurrection-hook.md` rejects private/active repos before any agent spends a token, and `pr-creation-hook.md` enforces spec-section references + health-delta in every PR body.

Practical impact: the one time a generated change would have broken the build, the hook stopped it before a PR could exist. That's enforcement, not etiquette.

## 4. Property-based testing caught what unit tests missed

`hypothesis` fuzzes arbitrary `owner/repo` strings against `/resurrect`. It caught:
- names with dots/dashes that naive validation rejected (false negatives),
- single-segment paths that should 400 but 202'd,
- a flakiness class where background pipeline work raced the assertion.

Unit tests would have shipped with a placeholder happy-path regex. PBT did not.

## 5. Spec-driven development survived contact with a real deploy

The spec's non-goals ("don't rewrite architecture", "don't deploy the resurrected app", "public repos only") kept the build small and shippable — exactly Sergio's "simple, focused" bar. The spec's success metrics (G7: health score before/after on the dashboard) is literally what our dashboard displays.

When the first deploy crashed on a non-UTF-8 em-dash in a Python file, and again on a FastAPI/pydantic pin mismatch, the fixes followed the spec's intent (minimal, intentional changes — nothing rewritten). Kiro-generated smoke checks then verified `/health` returned 200 before we called it done.

## 6. Kiro surfaces used (breadth, Dustin)

| Surface | How we used it |
|---|---|
| **Kiro IDE** | Entire build; spec-driven sessions for backend, frontend, docs |
| **Kiro CLI** | Repo scripts, deploy commands, smoke tests from the terminal |
| **Kiro Web** | Previewed the dashboard and iterated on the gothic UI |
| **Kiro Crew** | 4 custom agents orchestrated via the shared spec (not prompt chaining) |
| **Spec-driven dev** | `/.kiro/specs/resurrection-spec.md` — G1–G7, S1–S6 |
| **Agent hooks** | pre-resurrection gate, post-spec test gate, PR-creation gate |
| **Steering docs** | Accessibility, no-secrets, spec-citation, dead-repo threshold |
| **MCP** | GitHub MCP (repo read/PR), Filesystem MCP (spec + artifacts) |
| **Kiro Powers** | FastAPI route conventions, WCAG contrast for the dark theme |
| **Property-based testing** | `hypothesis` on the resurrection route |

## 7. The honest moment (the surprise #3)

The most useful thing Kiro did was *refuse* to overbuild. Early iterations wanted a full repo-rewriting engine. The spec's goals (G1–G7) scoped it to: **analyze → diagnose → plan → PR**, with the actual code edits traced to spec sections. The result is a working, demonstrable system instead of a grand demo that never ran.

Ambiguity we discovered in the spec: "PR opened" isn't verifiable for repos we don't own without a write token — we surface the PR URL from the pipeline and generate `CHANGELOG.resurrection.md` client-side as the tangible artifact. The spec taught us that a resurrection isn't done when code is patched; it's done when the **patch is reviewable and traced**.

## 8. Why this is Resurrection

Lazarus takes genuinely dead technology — archived repos, stale deps, unpatched CVEs — and brings it back with discipline: diagnosis before surgery, minimal traced patches, tests before PR, attribution after. An ICSE'25 study found **15% of 28,100 widely-used npm packages were abandoned within six years, exposing ~78,000 dependent GitHub projects** ([paper](https://www.cs.cmu.edu/~ckaestne/pdf/icse25_abandonment.pdf)); an MSR'20 study found **16% of active projects become unmaintained within a year** ([paper](https://arxiv.org/html/2003.04755)). Dead code isn't a vibe — it's an epidemic. Lazarus is the ambulance.

## 9. Reproduce the magic

```bash
git clone https://github.com/matricphase-dot/lazarus.git
cd lazarus/app && pip install -r requirements-dev.txt && pytest tests/ -v
cd .. && cd app && uvicorn main:app --host 0.0.0.0 --port 8000
# open http://127.0.0.1:8000 — resurrect https://github.com/twitterarchive/bootstrap
```

Eight tests pass. Every claim in this file traces to a file in the repo.
