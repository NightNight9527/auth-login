# Auth Login

A minimal React login UI with a tiny Express backend for demo authentication.

## Features
- Modern, clean login UI (React + Vite)
- Password login form
- Social login buttons (UI only)
- Minimal Express backend with a demo `/login` endpoint
- Vite proxy to backend for local development

## Tech Stack
- Frontend: React, Vite
- Backend: Node.js, Express

## Project Structure
- `src/` Frontend source
- `server/` Minimal backend service

## Getting Started

### 1) Start the backend
```bash
cd /Users/xumingyang03/go/auth-login/server
npm install
npm run dev
```
Backend runs on `http://localhost:4000`.

### 2) Start the frontend
```bash
cd /Users/xumingyang03/go/auth-login
npm install
npm run dev
```
Frontend runs on the Vite dev server (default `http://localhost:5173`).

## Demo Login
- Account: `admin`
- Password: `123456`

## How the Login Works
- The frontend submits `POST /login`
- In local dev, Vite proxies `/login` to `http://localhost:4000`
- In production, set `VITE_API_BASE` to your backend URL
- Backend validates credentials and returns a mock token

## Configuration
- Backend port: `server/server.js` (`PORT` or `process.env.PORT`)
- Proxy target: `vite.config.js`
- Frontend API base: `VITE_API_BASE`

## Notes
- This is a demo backend for local development only.
- Replace with your real authentication service in production.
