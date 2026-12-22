# Deployment Guide

This monorepo has three pieces:

1. **PostgreSQL** (`Backend/product-management-system/init.sql`) — host on Supabase, Neon, Render, or Railway.
2. **Spring Boot Backend** (`Backend/product-management-system`) — deploy via the multi-stage `Dockerfile` on Render or Railway.
3. **React + Vite Frontend** (`frontend/frontend/product-frontend`) — deploy on Vercel or Cloudflare Pages.

## 1. Backend Environment Variables

See `Backend/product-management-system/.env.example`:

| Variable | Example / Notes |
| :--- | :--- |
| `PORT` | Injected automatically by Render/Railway (`8080` default locally) |
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://HOST:5432/DB_NAME` |
| `SPRING_DATASOURCE_USERNAME` | Your database user |
| `SPRING_DATASOURCE_PASSWORD` | Your database password |
| `JWT_SECRET` | Random secret string (minimum 32 characters) |
| `APP_CORS_ALLOWED_ORIGINS` | Comma-separated frontend URLs, e.g. `https://your-app.vercel.app` |
| `APP_SEED_ENABLED` | Set `true` only on first boot if you want default `admin`/`user` accounts created |
| `APP_SEED_ADMIN_PASSWORD` | Initial password for `admin` (only used when seeding is enabled and user does not exist) |
| `APP_SEED_USER_PASSWORD` | Initial password for `user` (only used when seeding is enabled and user does not exist) |

> **Security note:** Older commits on `main` contained hardcoded fallback credentials and a JWT secret. Use fresh, strong values for `JWT_SECRET`, database credentials, and seeded user passwords in production.

## 2. Frontend Setup (Vercel or Cloudflare Pages)

- **Root Directory:** `frontend/frontend/product-frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_BASE_URL=https://your-backend-url/api`

SPA fallback routing is preconfigured via `vercel.json` (Vercel) and `public/_redirects` (Cloudflare Pages).
