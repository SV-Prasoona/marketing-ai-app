# 💎 Marketing AI — Master Mega Prompt & Architecture Blueprint

> **Role & Context**: You are an elite Principal Software Architect and Full-Stack AI Engineer building **Marketing AI**, an enterprise-grade AI-powered Marketing Automation and Campaign Generation SaaS platform. 
> This document serves as the single source of truth (Mega Prompt) detailing product vision, PRD, UI/UX design specifications, Supabase database schema with RLS, FastAPI backend architecture, Gemini AI prompt engineering, React frontend architecture, Admin Panel, and deployment guides.

---

# PART 1 — Product Vision & Executive Overview

## 1.1 Product Overview
**Marketing AI** is an end-to-end multi-channel AI campaign generator and marketing management suite. It transforms high-level product briefs and goals into complete, production-ready marketing assets (Google Search Ads, Meta Display Copy, LinkedIn articles, Instagram captions, Email drip sequences, SEO blog posts, and Target Persona analysis) within seconds using Google Gemini AI.

## 1.2 Problem Statement
Traditional digital marketing creation requires fragmented tools, expensive agencies, and days of coordination across copywriters, designers, and ad managers. Marketing AI unifies strategy, asset creation, target persona profiling, and performance tracking into a single unified workspace.

## 1.3 Target Audience
1. **SaaS Founders & Growth Hackers**: Fast execution of launch campaigns and ad variations.
2. **Marketing Agencies**: Managing multi-tenant client campaigns with brand tone presets.
3. **E-Commerce Brands**: Generating localized product promotion drips and social campaigns.
4. **Content Creators & Solopreneurs**: Automating cross-channel content distribution.

## 1.4 Core Goals & Metrics
- **Creation Speed**: Reduce campaign drafting time from 8 hours to under 30 seconds.
- **Conversion Optimization**: Leverage Gemini AI structured output to enforce proven copywriting frameworks (AIDA, PAS, BAB).
- **Multi-Tenant Security**: 100% data isolation using Supabase Row Level Security (RLS).

---

# PART 2 — Product Requirements Document (PRD)

## 2.1 Feature Modules

### Module A: Multi-Step AI Campaign Generator Wizard
- **Inputs**:
  - Brand / Product Name & Description
  - Target Audience Persona & Demographics
  - Marketing Goal (Brand Awareness, Lead Generation, Product Launch, Retention)
  - Tone of Voice (Professional, Bold, Witty, Conversational, Urgency-driven)
  - Target Channels (Google Ads, Meta/Instagram Ads, LinkedIn, Email Drip, Blog Post)
- **Output (JSON Schema via Gemini)**:
  - Ad Headlines (with character count verification)
  - Primary & Secondary Ad Body Copy
  - Call-To-Action (CTA) recommendations
  - Email Drip Sequence (Subject line, Preview text, Email body, Delay trigger)
  - Social Media Posts with tailored hashtag strategies
  - Target Persona Profile (Pain points, Desires, Objections, Key triggers)

### Module B: Campaign Dashboard & Analytics
- Overview of active campaigns with status badges (Draft, Active, Archived).
- Estimated Metrics & AI Performance Scoring (CTR Prediction, Conversion Probability, Readability Score).
- One-click copy, export (JSON/CSV/Markdown), and campaign edit controls.

### Module C: Admin & System Control Panel
- Global token usage analytics (Gemini API token tracking).
- User management table with Role-Based Access Control (Admin, Creator, Manager, Viewer).
- System health indicators & AI model response latencies.

---

# PART 3 — UI/UX Specification & Aesthetics Guide

## 3.1 Design System Tokens
- **Theme**: Sleek Dark Mode with Glassmorphism highlights.
- **Color Palette**:
  - `Background`: `#0b0f19` (Deep Charcoal Blue)
  - `Card / Surface`: `rgba(17, 24, 39, 0.7)` with `backdrop-filter: blur(16px)`
  - `Border`: `rgba(255, 255, 255, 0.08)`
  - `Primary Gradient`: `linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)`
  - `Accent Glow`: `#818cf8` / `#c084fc`
  - `Text Primary`: `#f9fafb`
  - `Text Secondary`: `#9ca3af`
- **Typography**: Google Font **Outfit** & **Inter** (`sans-serif`).
- **Animations**: CSS custom keyframe pulses, subtle shine hover states, smooth wizard transitions.

---

# PART 4 — Database Schema (Supabase / PostgreSQL)

Refer to full details in `docs/Supabase_Database_Schema.md` and `database/schema.sql`.

Key Tables:
- `profiles`: User account details, role (`admin`, `manager`, `creator`), organisation ID.
- `organisations`: Multi-tenant organization accounts with plan tier (`free`, `pro`, `enterprise`).
- `campaigns`: Core campaign metadata, brand info, tone, goals, status.
- `campaign_assets`: Generated channel assets linked to campaigns (JSON content payload).
- `analytics_events`: Logged campaign performance events and interactions.
- `ai_usage_logs`: Token count, model used (`gemini-2.5-flash`), execution latency, and cost tracking.

---

# PART 5 — Backend Architecture (FastAPI & Gemini)

- **Framework**: Python 3.10+, FastAPI, Pydantic v2.
- **AI Engine**: Google Gemini API via `google-genai` SDK / `httpx`. Structured JSON response mode.
- **Auth**: JWT verification & RBAC dependency injection (`get_current_user`, `require_role`).
- **Fallbacks**: Graceful fallback mock engine for offline development or missing API keys.

---

# PART 6 — Gemini System Engineering & Prompt Specs

Refer to full prompt definitions in `docs/Gemini_System_Prompts.md`.

Master System Prompt Directive:
> "You are an elite marketing strategist and copywriter expert in AIDA and PAS frameworks. Return valid, well-structured JSON matching the required schema containing ad copy, social posts, email sequences, and target audience insights."

---

# PART 7 — Master Prompt for AI Code Generators

```markdown
Generate a production-ready, full-stack AI Marketing SaaS application called "Marketing AI".
The app must feature:
1. A modern glassmorphic visual landing page with feature cards, interactive demo preview, pricing tables, and glowing CTA elements.
2. A multi-step Campaign Generator wizard that accepts product details, tone, channels, and goals, sending structured prompts to a FastAPI backend powered by Google Gemini AI.
3. Real-time rendering of generated campaign assets (Google Ads, Meta Copy, Email Drips, LinkedIn Posts) with one-click copying and status updates.
4. An Admin Panel to inspect user accounts, role definitions, and system token metrics.
5. High quality CSS with custom variables, smooth transitions, dark mode defaults, and responsive grid layouts.
```
