# Quillify — Paraphrase & Humanize (Demo)

This repository is a full-stack scaffold for a paraphrasing / "Quillbot-like" web service named **Quillify**.
It includes:
- **frontend/** — React single-page app (minimal, Vite-style structure)
- **backend/** — Node.js + Express API server with a simple paraphrase endpoint (mock implementation)
- `.gitignore`, `LICENSE`, and basic deployment instructions.

**This is a demo scaffold** — the paraphrase logic is a placeholder for demonstration. Replace the paraphrase implementation with a proper NLP/AI service (OpenAI, Hugging Face, your model) before production use.

## Quick start (development)

### Backend
```bash
cd backend
npm install
npm run dev       # starts server on http://localhost:4000
```

### Frontend
```bash
cd frontend
npm install
npm run dev       # starts React dev on http://localhost:3000 (or Vite default)
```

## Build for production (example)
1. Build frontend: `cd frontend && npm run build` (outputs to `dist` or `build` depending on tooling)
2. Serve static build from backend or with any static host. The backend contains an example `server.js` to serve production frontend when built into `frontend/dist`.
