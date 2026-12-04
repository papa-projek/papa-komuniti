# Papa-Project Komuniti

Komuniti profesional untuk ambil gig B2B dan kongsi komisen sebagai pasukan.

- **Frontend:** Next.js 14 (App Router, TypeScript) di `frontend/`
- **Backend:** FastAPI (Python 3.12) + SQLite di `backend/`
- **Ejen AI:** Scout, Qualifier, Proposal, C-Suite Translator, Workflow Detection (melalui Anthropic API, kunci hanya di pelayan)

## Struktur

```
papa-komuniti/
├── frontend/                 # Next.js
│   ├── app/                  # layout, page, globals.css
│   ├── components/           # JoinForm, AgentDemo, ContentHub, KnowledgeBoard, CommissionCalculator
│   └── lib/                  # api.ts (fetch ke backend), content.ts (kandungan Story/Reel/Post/Training/Quiz)
├── backend/                  # FastAPI
│   ├── app/
│   │   ├── main.py           # app, CORS, router
│   │   ├── config.py db.py models.py schemas.py ratelimit.py
│   │   ├── agents/           # prompts.py, runner.py
│   │   └── routers/          # members, knowledge, agents, commission
│   ├── tests/                # pytest
│   ├── requirements.txt  Dockerfile  .env.example
├── docker-compose.yml        # backend sahaja (pilihan)
└── .github/workflows/ci.yml  # ujian backend + build frontend
```

## Jalankan secara tempatan

**Backend**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # isi ANTHROPIC_API_KEY jika mahu ejen AI aktif
uvicorn app.main:app --reload # http://localhost:8000/docs
pytest
```

**Frontend**
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev                   # http://localhost:3000
```

## API

| Kaedah | Laluan | Fungsi |
|---|---|---|
| POST | `/api/members` | Daftar minat (emel/WhatsApp sama = kemas kini) |
| GET | `/api/members` | Senarai pendaftar, perlukan header `X-Admin-Key` |
| GET/POST | `/api/knowledge` | Papan perkongsian ilmu |
| POST | `/api/agents/run` | Jalankan ejen AI (had 10 permintaan seminit per IP) |
| POST | `/api/commission/calc` | Kiraan komisen deterministik |
| GET | `/api/health` | Status |

## Deploy

1. **Backend** → Render / Railway / Fly.io (guna `backend/Dockerfile`). Tetapkan env: `CORS_ORIGINS=https://<domain-frontend>`, `ANTHROPIC_API_KEY`, `ADMIN_KEY`.
   SQLite sesuai untuk permulaan; untuk produksi tukar `DATABASE_URL` kepada Postgres dan tambah `psycopg[binary]` dalam `requirements.txt`. Cakera percuma Render/Railway tidak kekal, jadi guna volume atau Postgres.
2. **Frontend** → Vercel (Root Directory: `frontend`). Tetapkan `NEXT_PUBLIC_API_URL=https://<domain-backend>`.
3. Selepas lulus CI, push ke `main` akan deploy automatik pada kebanyakan platform.

## Nota

- Jangan commit `.env`. Kunci API tidak pernah masuk ke frontend.
- Had kadar ringkas dalam memori; untuk berbilang instance guna Redis.
- Kadar dan pecahan komisen adalah contoh dan tertakluk kepada perjanjian bertulis antara ahli pasukan.
