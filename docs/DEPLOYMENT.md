# 🚀 Comprehensive Deployment Guide: Vercel & Render

This guide provides step-by-step instructions to deploy the **Marketing AI Application**:
- **Backend**: Deployed as a Python Web Service on **Render** (or Render AI Platform)
- **Frontend**: Deployed as a Vite React SPA on **Vercel**

---

## 📋 Table of Contents
1. [Prerequisites & Repository Setup](#1-prerequisites--repository-setup)
2. [Deploying Backend to Render](#2-deploying-backend-to-render)
3. [Deploying Frontend to Vercel](#3-deploying-frontend-to-vercel)
4. [Connecting Frontend to Backend (CORS & Environment Variables)](#4-connecting-frontend-to-backend)
5. [Database Setup (Supabase)](#5-database-setup-supabase)
6. [Verification & Troubleshooting](#6-verification--troubleshooting)

---

## 1. Prerequisites & Repository Setup

Ensure your project is pushed to a Git provider (GitHub, GitLab, or Bitbucket).

```bash
git add .
git commit -m "Configure deployment for Vercel and Render"
git push origin main
```

---

## 2. Deploying Backend to Render

You can deploy to Render using either **Option A: Render Blueprint (Recommended)** or **Option B: Manual Dashboard Setup**.

### Option A: Render Blueprint (1-Click Automated Setup)
1. Go to [Render Dashboard](https://dashboard.render.com/) and click **New +** -> **Blueprint**.
2. Connect your GitHub/GitLab repository.
3. Select the repository containing `backend/render.yaml`.
4. Render will automatically read `render.yaml` and prompt you for required environment variables:
   - `GEMINI_API_KEY`: Your Gemini API key from Google AI Studio.
   - `SUPABASE_URL`: (Optional) Supabase project URL.
   - `SUPABASE_SERVICE_ROLE_KEY`: (Optional) Supabase secret service key.
   - `ALLOWED_ORIGINS`: Set to your Vercel frontend URL once generated (e.g. `https://marketing-ai-frontend.vercel.app`), or `*`.
5. Click **Apply**. Render will automatically build (`pip install -r requirements.txt`) and launch your FastAPI backend.

### Option B: Manual Render Web Service Setup
1. On [Render Dashboard](https://dashboard.render.com/), click **New +** -> **Web Service**.
2. Connect your Git repository.
3. Configure the following fields:
   - **Name**: `marketing-ai-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Under **Environment Variables**, add:
   - `ENVIRONMENT` = `production`
   - `GEMINI_API_KEY` = `your_gemini_api_key`
   - `JWT_SECRET` = `your_secure_jwt_secret`
   - `ALLOWED_ORIGINS` = `*` (or your Vercel URL)
5. Click **Create Web Service**.
6. Once deployed, note down your backend URL (e.g., `https://marketing-ai-backend.onrender.com`).

---

## 3. Deploying Frontend to Vercel

### Option A: Vercel Dashboard (Recommended)
1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New...** -> **Project**.
2. Import your Git repository.
3. Configure the deployment settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click *Edit* and select `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Expand **Environment Variables** and add:
   - **Key**: `VITE_API_BASE_URL`
   - **Value**: `https://marketing-ai-backend.onrender.com/api/v1` *(Replace with your actual Render backend URL)*
5. Click **Deploy**.

### Option B: Vercel CLI
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Navigate to `frontend` directory:
   ```bash
   cd frontend
   vercel --prod
   ```
3. Follow the CLI prompts, select Root Directory `./`, and set `VITE_API_BASE_URL` when prompted for environment variables.

---

## 4. Connecting Frontend to Backend

1. **Copy Vercel URL**: Copy your deployed frontend domain (e.g. `https://marketing-ai-frontend.vercel.app`).
2. **Update Render CORS**:
   - Go to your Render Web Service -> **Environment**.
   - Set `ALLOWED_ORIGINS` to `https://marketing-ai-frontend.vercel.app`.
   - Save changes (Render will redeploy automatically).

---

## 5. Database Setup (Supabase)

If using Supabase database:
1. Open your [Supabase Dashboard](https://supabase.com/dashboard).
2. Go to **SQL Editor** -> **New Query**.
3. Copy and run the contents of [database/schema.sql](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/database/schema.sql).
4. Copy your Supabase URL and Service Role Key into your Render Backend Environment Variables.

---

## 6. Verification & Troubleshooting

### Verification Checklist
- [ ] Visit `https://<your-render-app>.onrender.com/` -> Should return `{"message": "Welcome to Marketing AI API", "status": "online"}`.
- [ ] Visit `https://<your-render-app>.onrender.com/docs` -> Interactive Swagger API documentation should load.
- [ ] Visit `https://<your-vercel-app>.vercel.app` -> Modern UI dashboard loads without errors.
- [ ] Test generating a campaign in the frontend dashboard.

### Troubleshooting
- **CORS Error in Browser Console**: Ensure `ALLOWED_ORIGINS` on Render includes your exact Vercel frontend URL (including `https://` without trailing slash).
- **504 Gateway Timeout on Render Free Tier**: Render free instances spin down after 15 minutes of inactivity. First request might take 30-50 seconds to cold-start.
- **Client Fallback Mode**: If backend is down or unreachable, the frontend automatically falls back to client mock data so the app remains fully interactive.
