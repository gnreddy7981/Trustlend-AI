# Trustlend AI

Trustlend AI is a smart-lending and financial-trust platform concept combining
AI-assisted risk insights with blockchain-based transparency.

## Current status

The implemented application is a React + Vite frontend demo with authentication
screens and a protected dashboard. Sign-in is demo-only: no real account,
backend API, wallet, AI service, or blockchain integration is connected yet.
Dashboard controls that require these services show an unavailable status
instead of claiming that an operation succeeded.

## Run the frontend

```powershell
cd frontend
npm install
npm run dev
```

Create a production build with `npm run build`.

## Frontend routes

- `/login` — demo sign-in
- `/register` — registration form validation
- `/forgot-password` — recovery status
- `/dashboard` — existing dashboard, behind a frontend demo-session gate

The demo sign-in accepts any valid email address and a password of at least
eight characters. It does not verify identities or create accounts. The
frontend route gate is not production authorization.

## Project areas

- `frontend/` — React + Vite application
- `backend/` — reserved for backend services
- `ai-service/` — reserved for AI risk services
- `blockchain/` — reserved for smart contracts
- `documentation/` — project documentation
