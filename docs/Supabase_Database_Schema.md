# 🗄️ Marketing AI — Supabase Database Schema & RLS Specification

## 1. Entity-Relationship Overview

```mermaid
erDiagram
    ORGANISATIONS ||--o{ PROFILES : contains
    ORGANISATIONS ||--o{ CAMPAIGNS : owns
    CAMPAIGNS ||--o{ CAMPAIGN_ASSETS : contains
    CAMPAIGNS ||--o{ ANALYTICS_EVENTS : tracks
    PROFILES ||--o{ AI_USAGE_LOGS : generates
```

---

## 2. Table Definitions & Column Specifications

### 2.1 `organisations`
Stores multi-tenant organization details.
- `id` (UUID, Primary Key, Default: `gen_random_uuid()`)
- `name` (TEXT, NOT NULL)
- `plan_tier` (TEXT, DEFAULT 'free' — 'free', 'pro', 'enterprise')
- `created_at` (TIMESTAMPTZ, DEFAULT `now()`)

### 2.2 `profiles`
User account profiles extending Supabase `auth.users`.
- `id` (UUID, Primary Key, References `auth.users(id) ON DELETE CASCADE`)
- `org_id` (UUID, References `organisations(id)`)
- `email` (TEXT, UNIQUE, NOT NULL)
- `full_name` (TEXT)
- `role` (TEXT, DEFAULT 'creator' — 'admin', 'manager', 'creator', 'viewer')
- `created_at` (TIMESTAMPTZ, DEFAULT `now()`)

### 2.3 `campaigns`
Core campaign metadata.
- `id` (UUID, Primary Key, Default: `gen_random_uuid()`)
- `org_id` (UUID, References `organisations(id)`)
- `created_by` (UUID, References `profiles(id)`)
- `title` (TEXT, NOT NULL)
- `product_name` (TEXT, NOT NULL)
- `target_audience` (TEXT)
- `goal` (TEXT)
- `tone` (TEXT)
- `status` (TEXT, DEFAULT 'draft' — 'draft', 'active', 'archived')
- `ai_score` (NUMERIC, DEFAULT 8.5)
- `created_at` (TIMESTAMPTZ, DEFAULT `now()`)
- `updated_at` (TIMESTAMPTZ, DEFAULT `now()`)

### 2.4 `campaign_assets`
Generated assets (Google Ads, Meta Copy, Emails, Social posts) linked to campaigns.
- `id` (UUID, Primary Key, Default: `gen_random_uuid()`)
- `campaign_id` (UUID, References `campaigns(id) ON DELETE CASCADE`)
- `channel` (TEXT, NOT NULL — 'google_ads', 'meta_ads', 'email_drip', 'linkedin', 'blog')
- `headline` (TEXT)
- `body_content` (JSONB, NOT NULL)
- `cta` (TEXT)
- `created_at` (TIMESTAMPTZ, DEFAULT `now()`)

### 2.5 `ai_usage_logs`
Tracks Gemini API tokens and execution performance.
- `id` (UUID, Primary Key, Default: `gen_random_uuid()`)
- `user_id` (UUID, References `profiles(id)`)
- `model_used` (TEXT, NOT NULL)
- `prompt_tokens` (INTEGER, DEFAULT 0)
- `completion_tokens` (INTEGER, DEFAULT 0)
- `latency_ms` (INTEGER, DEFAULT 0)
- `created_at` (TIMESTAMPTZ, DEFAULT `now()`)

---

## 3. Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE organisations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_usage_logs ENABLE ROW LEVEL SECURITY;

-- Campaigns Policy: Users can only access campaigns belonging to their organization
CREATE POLICY campaign_org_isolation ON campaigns
    FOR ALL
    USING (org_id IN (
        SELECT org_id FROM profiles WHERE id = auth.uid()
    ));

-- Assets Policy: Users can access assets of campaigns within their organization
CREATE POLICY asset_org_isolation ON campaign_assets
    FOR ALL
    USING (campaign_id IN (
        SELECT id FROM campaigns WHERE org_id IN (
            SELECT org_id FROM profiles WHERE id = auth.uid()
        )
    ));
```
