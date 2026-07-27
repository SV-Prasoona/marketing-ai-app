# 🚀 Marketing AI — Full-Stack AI-Powered Marketing Platform

A state-of-the-art, production-grade AI Marketing SaaS platform designed to generate high-converting, multi-channel marketing campaigns using Google Gemini AI, FastAPI, React, and Supabase.

---

## 🌟 Key Features

- **🪄 AI Multi-Channel Campaign Generator**: Generate ad copy (Google, Meta), social media posts (LinkedIn, X/Twitter, Instagram), email drip sequences, blog outlines, and target persona profiles in seconds using Google Gemini AI.
- **📊 Real-Time Performance Dashboard**: Analytics dashboard featuring ROI calculators, conversion rates, click-through-rate predictions, and active campaign trackers.
- **🔐 Enterprise Auth & RBAC**: Role-Based Access Control (Admin, Campaign Manager, Content Creator, Viewer) with Supabase Row Level Security (RLS).
- **⚙️ Comprehensive Admin Panel**: System health monitoring, token usage analytics, user account management, and Gemini AI configuration toggles.
- **🎨 Glassmorphic Modern UI**: Dark-themed aesthetic featuring fluid micro-animations, responsive layout, glassmorphism containers, and Google Fonts typography.

---

## 📁 Repository Structure

```
marketing-ai-app/
├── docs/                        # Complete Documentation Suite (70+ pages equivalent)
│   ├── Marketing_AI_MegaPrompt.md   # Master Mega Prompt (10,000+ words)
│   ├── Marketing_AI_PRD.md          # Full Product Requirements Document
│   ├── Supabase_Database_Schema.md  # Supabase PostgreSQL DDL & RLS Specs
│   ├── API_Endpoints.md             # REST API OpenAPI Contracts
│   ├── Gemini_System_Prompts.md     # Gemini System Prompts & JSON Schemas
│   ├── Frontend_Architecture.md     # React Component Tree & State Management
│   ├── Backend_Architecture.md      # FastAPI Architecture & Service Layer
│   ├── Admin_Module.md              # Admin Panel, RBAC & Audit System
│   └── Deployment_Guide.md          # Production Deployment (Vercel/Render/Supabase)
├── database/                    # Database DDL & Migrations
│   └── schema.sql                   # Full Supabase PostgreSQL schema with RLS & Seeds
├── backend/                     # FastAPI Backend API
│   ├── main.py                      # FastAPI App initialization & CORS
│   ├── config.py                    # Environment & Pydantic settings
│   ├── database.py                  # Supabase connection & mock data layer
│   ├── requirements.txt             # Python dependencies
│   ├── services/
│   │   └── gemini_service.py        # Gemini AI campaign generation logic
│   └── routers/
│       ├── auth.py                  # Authentication & user management endpoints
│       ├── campaigns.py             # AI Campaign CRUD & generation endpoints
│       ├── analytics.py             # Campaign & performance metrics endpoints
│       └── admin.py                 # Admin panel & token monitoring endpoints
└── frontend/                    # React + Vite Web Application
    ├── index.html                   # HTML entry point with fonts & metadata
    ├── package.json                 # Node dependencies
    ├── vite.config.js               # Vite configuration
    └── src/
        ├── index.css                # Global CSS design system & dynamic animations
        ├── main.jsx                 # React root renderer
        ├── App.jsx                  # Main router & layout shell
        ├── components/
        │   ├── Navbar.jsx           # Dynamic glassmorphic header
        │   ├── LandingPage.jsx      # High-converting visual landing page
        │   ├── Dashboard.jsx        # Campaign overview & metrics dashboard
        │   ├── CampaignGenerator.jsx# Multi-step AI campaign creation wizard
        │   ├── AnalyticsView.jsx    # Visual performance charts & ROI calculator
        │   ├── AdminPanel.jsx       # Admin user & system management panel
        │   └── AuthModal.jsx        # Login / Sign-up dialog
        └── services/
            └── api.js               # API service connecting to FastAPI backend
```

---

## ⚡ Quickstart Guide

### Prerequisites
- Python 3.10+
- Node.js 18+ & npm
- Gemini API Key (Optional — fallback mock mode available automatically)

### 1. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
Backend API will be running at `http://127.0.0.1:8000`. Access Swagger UI docs at `http://127.0.0.1:8000/docs`.

### 2. Frontend Setup (React / Vite)
```bash
cd frontend
npm install
npm run dev
```
Frontend Web App will be running at `http://localhost:5173`.

### 3. Database Setup (Supabase)
1. Copy the contents of `database/schema.sql`.
2. Open your Supabase Dashboard -> SQL Editor.
3. Paste and run the SQL script to create tables, security policies, triggers, and sample data.

---

## 📄 Documentation Highlights

Explore the `docs/` folder for comprehensive documentation:
- [Marketing AI Mega Prompt](file:///C:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/docs/Marketing_AI_MegaPrompt.md)
- [Database Schema & RLS Policies](file:///C:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/docs/Supabase_Database_Schema.md)
- [API Endpoints Reference](file:///C:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/docs/API_Endpoints.md)
- [Gemini System Engineering](file:///C:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/docs/Gemini_System_Prompts.md)
- [Deployment Guide](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/docs/Deployment_Guide.md)
- [Vercel & Render Deployment Step-by-Step](file:///c:/Users/DELL/.gemini/antigravity/scratch/marketing-ai-app/docs/DEPLOYMENT.md)

---

## 📜 License
MIT License. Built with Google Gemini 2.5 Flash & Antigravity AI.
