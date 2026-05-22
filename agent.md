# Agent Rules

## Tools
- Use **bun** / **bunx** for all JavaScript/TypeScript tasks (install, dev, build, lint, format)
- Use **uv** for all Python tasks (sync, add, run, build)

## Conventions
- Frontend: React + TypeScript + Vite (under `frontend/`)
- Backend: FastAPI + Python (under `backend/`)
- Run `bun run build` before committing frontend changes
- Run `uv run uvicorn main:app --reload` to start the backend dev server
- Keep dependencies minimal and up to date
