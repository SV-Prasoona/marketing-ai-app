# 🔌 Marketing AI — API Endpoints & OpenAPI Contract

## Base URL
- Local: `http://127.0.0.1:8000/api/v1`
- Production: `https://api.marketingai.com/api/v1`

---

## 1. Authentication Endpoints (`/auth`)

### `POST /auth/register`
Register a new user account and organization.
- **Request Body**:
```json
{
  "email": "user@company.com",
  "password": "SecurePassword123!",
  "full_name": "Sarah Chen",
  "org_name": "GrowthLabs Inc"
}
```
- **Response (201 Created)**:
```json
{
  "user_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
  "role": "manager"
}
```

### `POST /auth/login`
Authenticate existing user.
- **Response (200 OK)**: Token object + user profile.

---

## 2. AI Campaign Endpoints (`/campaigns`)

### `POST /campaigns/generate`
Trigger Gemini AI multi-channel campaign generation.
- **Request Body**:
```json
{
  "product_name": "Antigravity Cloud",
  "description": "AI-powered cloud development workspace for rapid coding.",
  "target_audience": "Software Engineers & Tech Leads",
  "goal": "Product Launch & Trial Signups",
  "tone": "Bold & Technical",
  "channels": ["google_ads", "meta_ads", "email_drip", "linkedin"]
}
```
- **Response (200 OK)**:
```json
{
  "campaign_id": "c71a3d90-8e12-4211-a83a-101112131415",
  "title": "Antigravity Cloud Launch Campaign",
  "ai_score": 9.4,
  "assets": {
    "google_ads": {
      "headlines": ["Build Apps 10x Faster with AI", "Antigravity Cloud IDE"],
      "descriptions": ["Next-gen cloud workspace for AI pair programming. Start your free trial today."]
    },
    "meta_ads": {
      "primary_text": "Stop spending hours writing boilerplate code...",
      "headline": "Supercharge Your Engineering Workflow"
    },
    "email_drip": [
      {
        "subject": "Welcome to Antigravity Cloud 🚀",
        "preview": "Your new AI coding workflow starts here",
        "body": "Hi there..."
      }
    ],
    "linkedin": {
      "post_content": "Excited to introduce Antigravity Cloud! 🚀...",
      "hashtags": ["#AI", "#SoftwareEngineering", "#DevTools"]
    }
  }
}
```

### `GET /campaigns`
Fetch list of user campaigns with status and asset counts.

---

## 3. Analytics Endpoints (`/analytics`)

### `GET /analytics/overview`
Get aggregated dashboard stats: total campaigns, total assets, avg AI score, conversion rate estimates.

---

## 4. Admin Endpoints (`/admin`)

### `GET /admin/users`
Fetch user management list (Admin only).

### `GET /admin/token-metrics`
Fetch Gemini API token consumption logs and cost tracking.
