# Lecture Notes AI

A minimal AI-powered lecture notes app. This monorepo contains a Vite + React client and an Express server (with MongoDB) that provides auth and API endpoints.

**Stack**
- Client: React, Vite, Tailwind CSS, GSAP
- Server: Node.js, Express, Mongoose, JWT

**Repository layout**
- client/ — React frontend (Vite)
- server/ — Node/Express backend
- ai/ — (experimental / ML helpers)

**Quick start (development)**
Prerequisites: Node.js (18+), npm or yarn, MongoDB instance.

1. Setup server

```bash
cd server
npm install
# create .env with MONGO_URI and JWT_SECRET, optional PORT
npm run dev    # or npm start (depending on package.json)
```

2. Setup client

```bash
cd client
npm install
# create .env (Vite) with VITE_API_URL, e.g. VITE_API_URL=http://localhost:5000/api
npm run dev
```

Open the client (Vite) URL printed in the terminal (usually http://localhost:5173).

**Environment variables**
- Server (.env)
  - `MONGO_URI` — MongoDB connection string
  - `JWT_SECRET` — secret for signing tokens
  - `PORT` — optional, default 5000
- Client (.env.local)
  - `VITE_API_URL` — base API URL, e.g. `http://localhost:5000/api`

**Auth / Storage**
- Client stores auth info in `localStorage` keys: `token` and `user`.
- API endpoints (examples)
  - `POST /api/auth/register` — register user (returns token + user fields)
  - `POST /api/auth/login` — login (returns token + user fields)

**Logout**
- Remove `token` and `user` from `localStorage` and navigate to the landing page.

**Building for production**
- Client: `cd client && npm run build` — serve the `dist/` with any static server.
- Server: build step not required; run `node server.js` or the start script defined in `server/package.json`.

**Developer notes**
- Frontend pages are in `client/src/pages/` (Login, Signup, etc.).
- Shared API helper: `client/config/api.js` (uses `VITE_API_URL`).
- If you see `409 Conflict` on register, the server is returning `User already exists` — check request payload and email uniqueness.

**Contributing**
- Branch from `main`, open PRs, include a short description and testing steps.

**Contact / Maintainers**
- Add your team contacts here.

---

If you want, I can:
- Add a short CONTRIBUTING.md with workflows
- Add example `.env.example` files for client and server
- Add a script to run client+server concurrently

