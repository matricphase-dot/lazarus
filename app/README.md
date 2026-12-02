# Lazarus Backend

FastAPI service for the Lazarus resurrection pipeline.

## Run locally

```bash
cd app
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

The app also serves the static frontend from `../frontend` on the same port (`/`), so a
single process gives you the full experience.

## Run tests

```bash
cd app
pip install -r requirements-dev.txt
pytest tests/ -v
```

## Endpoints

- `GET /api` — project info (JSON)
- `GET /` — the frontend (HTML, when `../frontend` exists)
- `GET /health` — health check
- `GET /stats` — aggregate ledger stats (resurrections, PRs, avg health gain, CVE remediations)
- `POST /resurrect` — start resurrection pipeline (body: `{ "repo_url": "https://github.com/owner/repo" }`)
- `GET /resurrect/{id}` — full resurrection record: status, autopsy, causes, health scores, grades, spec sections, events
- `GET /resurrects?status=&limit=` — list ledger records

## How the pipeline works

1. **Archivist** — queries the GitHub REST API (unauthenticated, public repos): push recency,
   stars, forks, open issues, license, archived flag, dependency manifests, description.
2. **Mortician** — derives cause of death + a 0–10 health score from real signals.
3. **Surgeon** — selects spec sections to apply and projects the post-surgery health score.
4. **Embalmer** — writes tests/README/changelog (simulated via post-spec hook) and opens the PR.

If GitHub is unreachable or rate-limited, the pipeline falls back to a **deterministic
heuristic** derived from the repository name — clearly labelled with `simulated: true`
in the API and an "offline heuristic" note in the log — so the demo never breaks.

## Kiro Integration

This backend is the orchestration layer for Kiro Crew agents defined in `../.kiro/agents/`.
In production, the background pipeline drives real agents via the GitHub MCP server and
Filesystem MCP.

## Deploy (Render)

- Build: `pip install --no-cache-dir -r app/requirements.txt`
- Start: `cd app && uvicorn main:app --host 0.0.0.0 --port $PORT`
- (A root `Procfile` is included for platforms that use one.)
