# Pipeline Editor

![React](https://img.shields.io/badge/React-20232a?logo=react) ![FastAPI](https://img.shields.io/badge/FastAPI-009688) ![uv](https://img.shields.io/badge/uv-DE5FE9)

Connect nodes on a canvas and check whether the resulting graph contains cycles.

![Pipeline editor](frontend/docs/preview.jpg)

## Structure

```
├── frontend/   React + TypeScript + Vite
├── backend/    FastAPI + Python (uv)
```

## Quick Start

```bash
# Terminal 1, from the repository root
cd frontend
bun install --frozen-lockfile
bun dev

# Terminal 2, from the repository root
cd backend
uv sync --locked
uv run uvicorn main:app --reload
```

## Commands

| Action | Frontend (bun) | Backend (uv) |
|--------|----------------|--------------|
| Install | `bun install` | `uv sync` |
| Dev | `bun dev` | `uv run uvicorn main:app --reload` |
| Build | `bun run build` | - |
| Lint | `bun run lint` | `uv run ruff check` |

Run `uv run python -m unittest` inside `backend/`. Set `VITE_API_URL` to override the default API origin (`http://localhost:8000`). Duplicate node IDs and missing edge endpoints return HTTP 422.
