def test_health(client):
    r = client.get("/api/health")
    assert r.status_code == 200 and r.json()["ai_enabled"] is False


def test_join_and_upsert(client):
    body = {"name": "Aina", "contact": "Aina@Example.com", "role": "Technical Closer"}
    assert client.post("/api/members", json=body).status_code == 201
    body["role"] = "Industry Insider"
    r = client.post("/api/members", json=body)
    assert r.json()["role"] == "Industry Insider"
    lst = client.get("/api/members", headers={"X-Admin-Key": "secret"}).json()
    assert len(lst) == 1 and lst[0]["contact"] == "aina@example.com"


def test_members_list_requires_key(client):
    assert client.get("/api/members").status_code == 403
    assert client.get("/api/members", headers={"X-Admin-Key": "x"}).status_code == 403


def test_join_validation(client):
    r = client.post("/api/members", json={"name": " ", "contact": "a@b.co", "role": "Technical Closer"})
    assert r.status_code == 422
    r = client.post("/api/members", json={"name": "X", "contact": "a@b.co", "role": "Hacker"})
    assert r.status_code == 422


def test_knowledge(client):
    assert client.post("/api/knowledge", json={"name": "", "text": "Tip prompt"}).status_code == 201
    posts = client.get("/api/knowledge").json()
    assert posts[0]["text"] == "Tip prompt" and posts[0]["name"] is None


def test_commission_default(client):
    r = client.post("/api/commission/calc", json={"deal_value": 50000, "rate_percent": 15}).json()
    assert r["pool"] == 7500
    assert r["lines"][0]["amount"] == 2625


def test_commission_bad_split(client):
    r = client.post("/api/commission/calc", json={"deal_value": 1000, "rate_percent": 10, "splits": {"A": 60, "B": 30}})
    assert r.status_code == 422


def test_agent_unavailable_without_key(client):
    r = client.post("/api/agents/run", json={"agent": "scout", "input": "Kilang 120 pekerja salin data manual"})
    assert r.status_code == 503


def test_agent_validation(client):
    assert client.post("/api/agents/run", json={"agent": "nope", "input": "x" * 20}).status_code == 422
