# 🚀 Marketing AI — Deployment & Environment Guide

> **Note**: For step-by-step instructions with diagrams and CLI walkthroughs, see [DEPLOYMENT.md](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/docs/DEPLOYMENT.md).

## 1. Environment Variables Configuration

### Backend (`backend/.env` / Render Env Vars)
```env
PORT=10000
ENVIRONMENT=production
GEMINI_API_KEY=your_google_gemini_api_key_here
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=super_secret_jwt_key_change_in_production
ALLOWED_ORIGINS=https://your-app.vercel.app,http://localhost:5173
```

### Frontend (`frontend/.env` / Vercel Env Vars)
```env
VITE_API_BASE_URL=https://marketing-ai-backend.onrender.com/api/v1
```

---

## 2. Frontend Deployment (Vercel)
1. Import repository on [Vercel](https://vercel.com).
2. Set Root Directory to `frontend`.
3. Framework Preset: **Vite** (uses [frontend/vercel.json](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/frontend/vercel.json)).
4. Configure environment variable `VITE_API_BASE_URL`.
5. Deploy!

---

## 3. Backend Deployment (Render)
1. Import repository on [Render](https://render.com) using Blueprint ([backend/render.yaml](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/backend/render.yaml)) or Web Service.
2. Root Directory: `backend`.
3. Build Command: `pip install -r requirements.txt`.
4. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT` (configured via [backend/Procfile](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/backend/Procfile)).

---

## 4. Database Setup (Supabase)
Execute [database/schema.sql](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/database/schema.sql) inside the Supabase SQL Editor.

