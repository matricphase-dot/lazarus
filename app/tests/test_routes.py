"""Tests for Lazarus routes (property-based + unit)."""

import os

os.environ["LAZARUS_FAST_PIPELINE"] = "1"  # no sleeps, no network — instant pipeline

import time

from fastapi.testclient import TestClient
from hypothesis import given, settings, strategies as st

from main import app

client = TestClient(app)


def test_api_root():
    response = client.get("/api")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Lazarus"
    assert "Kiroween 2026" in data["hackathon"]


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "alive"


def test_stats_shape():
    response = client.get("/stats")
    assert response.status_code == 200
    data = response.json()
    for key in (
        "total_resurrections",
        "completed",
        "prs_opened",
        "avg_health_gain",
        "spec_sections_applied",
        "cve_remediations",
        "agents",
        "hooks",
    ):
        assert key in data


def test_resurrect_valid_github_url():
    response = client.post(
        "/resurrect",
        json={"repo_url": "https://github.com/octocat/Hello-World"},
    )
    assert response.status_code == 202
    data = response.json()
    assert data["status"] == "ingested"
    assert "resurrection_id" in data


@settings(max_examples=50, deadline=None)
@given(
    owner=st.from_regex(r"[A-Za-z0-9][A-Za-z0-9.-]{0,38}", fullmatch=True),
    name=st.from_regex(r"[A-Za-z0-9][A-Za-z0-9._-]{0,38}", fullmatch=True),
)
def test_resurrect_arbitrary_repo_names(owner, name):
    """Property-based test: any well-formed owner/repo pair is accepted."""
    url = f"https://github.com/{owner}/{name}"
    response = client.post("/resurrect", json={"repo_url": url})
    assert response.status_code == 202


def test_resurrect_invalid_url():
    response = client.post("/resurrect", json={"repo_url": "https://notgithub.com/x/y"})
    assert response.status_code == 400


def test_resurrect_malformed_repo_path():
    response = client.post("/resurrect", json={"repo_url": "https://github.com/onlyone"})
    assert response.status_code == 400


def test_resurrect_lifecycle_completes():
    response = client.post(
        "/resurrect",
        json={"repo_url": "https://github.com/octocat/Hello-World"},
    )
    rid = response.json()["resurrection_id"]
    # Pipeline runs in the background; poll briefly.
    final = None
    for _ in range(40):
        rec = client.get(f"/resurrect/{rid}").json()
        if rec["status"] == "pr-opened":
            final = rec
            break
        time.sleep(0.25)
    assert final is not None
    assert final["health_score_after"] > final["health_score_before"]
    assert final["pr_url"]
    assert len(final["events"]) >= 5
