# Pipeline Editor

A node-based pipeline editor with a React frontend and FastAPI backend.

## Structure

```
├── frontend/   React + TypeScript + Vite
├── backend/    FastAPI + Python (uv)
```

## Quick Start

```bash
# Frontend
cd frontend
bun install
bun dev

# Backend
cd backend
uv sync
uv run uvicorn main:app --reload
```

## Commands

| Action | Frontend (bun) | Backend (uv) |
|--------|----------------|--------------|
| Install | `bun install` | `uv sync` |
| Dev | `bun dev` | `uv run uvicorn main:app --reload` |
| Build | `bun run build` | - |
| Lint | `bun run lint` | - |
