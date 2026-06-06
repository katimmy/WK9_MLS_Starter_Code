# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ThreadHive** — a Reddit-like discussion platform (MERN-ish stack: React + Express + MongoDB). Two separate apps in this repo:

| App | Directory | Port |
|---|---|---|
| Frontend | `threadhive-frontend/` | 5173 (Vite dev) |
| Backend | `threadhive-backend/` | 5000 |

---

## Commands

### Frontend (`threadhive-frontend/`)
```bash
npm run dev          # Vite dev server
npm run build        # Production build
npm run lint         # ESLint
npm test             # Vitest (jsdom)
npm run test:ui      # Vitest with browser UI
npm run test:coverage
```

### Backend (`threadhive-backend/`)
```bash
npm run dev          # nodemon dev server
npm start            # production server
npm test             # Vitest (node)
npm run populate     # seed MongoDB
npm run format       # Prettier
```

### Running a single test
```bash
# From either app directory:
npx vitest run tests/unit/someFile.test.js
```

---

## Architecture

### Backend: `Routes → Controllers → Services → Models`

```
src/
  app.js           # Express setup: middleware, route mounts, error handler
  models/          # Mongoose schemas (User, Thread, Comment, Subreddit) — all use timestamps: true
  routes/          # Express routers
  controllers/     # Thin handlers — no try/catch (Express 5 propagates async errors)
  services/        # Business logic — throw createAppError(message, statusCode) on failure
  middleware/
    authHandler.js # Verifies JWT, attaches req.user = { id, isAdmin }
    errorHandler.js# Centralised error response
  utils/
    createAppError.js
  scripts/
    populate_db.js # Seed script
```

**API responses:**
- Success: `{ success: true, message?, data: { ... } }`
- Error: `{ success: false, message: "..." }`

**Security:** Helmet headers, CORS, express-rate-limit (100 req / 15 min).

**Auth:** JWT (7-day expiry, `JWT_SECRET` env var). Passwords hashed with bcryptjs.

**Planned feature:** Gemini API integration for thread summarization and text rephrasing (`GEMINI_API_KEY` env var).

---

### Frontend: React 19 + Redux Toolkit + React Router 7

```
src/
  main.jsx             # Entry — Redux Provider wraps app
  App.jsx              # Root component + route definitions
  store/store.js       # Redux store
  reducers/            # Redux slices: auth, threads, currentThread, comments, subreddits, theme
  services/            # API call functions (authService, threadService, …)
  api/
    axiosInstance.js   # Axios client — base URL: http://localhost:5000/api
    config/apiConfig.js# Endpoint constants
  components/          # Reusable UI (Header, Footer, Sidebar, …)
  pages/               # Page-level components (Home, ThreadPage, Profile, Auth)
  utils/               # handleApiError, etc.
```

API errors flow through `handleApiError` in `utils/`; services call `axiosInstance` and dispatch Redux actions.

---

## Testing

### Backend
- `mongodb-memory-server` for full DB isolation — no real MongoDB needed
- Timeout set to 60 s in `vitest.config.js` (MongoDB start-up)
- `tests/setup.js` handles connect/disconnect lifecycle
- `tests/unit/` — service and middleware tests
- `tests/integration/` — full HTTP tests against the Express app

### Frontend
- MSW (Mock Service Worker) for API mocking in `tests/setup.js`
- `tests/unit/` — component and Redux slice tests
- `tests/integration/` — user-flow tests (auth, threads, comments, subreddits)

---

## Environment Variables

Copy `threadhive-backend/.env.example` → `threadhive-backend/.env`. Key vars:

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRATION` | Token TTL (default `7d`) |
| `GEMINI_API_KEY` | Google Gemini API (planned AI features) |
