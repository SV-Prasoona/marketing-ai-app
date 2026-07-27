-- ==========================================
-- MARKETING AI — SUPABASE POSTGRESQL SCHEMA
-- ==========================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------
-- 1. ORGANISATIONS TABLE
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.organisations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    plan_tier VARCHAR(50) DEFAULT 'free' CHECK (plan_tier IN ('free', 'pro', 'enterprise')),
    max_campaigns INT DEFAULT 10,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------
-- 2. PROFILES TABLE (Extends auth.users)
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY,
    org_id UUID REFERENCES public.organisations(id) ON DELETE SET NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'creator' CHECK (role IN ('admin', 'manager', 'creator', 'viewer')),
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------
-- 3. CAMPAIGNS TABLE
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id UUID NOT NULL REFERENCES public.organisations(id) ON DELETE CASCADE,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_description TEXT NOT NULL,
    target_audience TEXT,
    goal VARCHAR(100),
    tone VARCHAR(100),
    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
    ai_score NUMERIC(3, 1) DEFAULT 8.5,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------
-- 4. CAMPAIGN ASSETS TABLE
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.campaign_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
    channel VARCHAR(50) NOT NULL CHECK (channel IN ('google_ads', 'meta_ads', 'email_drip', 'linkedin', 'blog_post')),
    headline TEXT,
    body_content JSONB NOT NULL,
    cta VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------
-- 5. ANALYTICS EVENTS TABLE
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID REFERENCES public.campaigns(id) ON DELETE CASCADE,
    event_type VARCHAR(100) NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------
-- 6. AI USAGE LOGS TABLE
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.ai_usage_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    model_used VARCHAR(100) DEFAULT 'gemini-2.5-flash',
    prompt_tokens INT DEFAULT 0,
    completion_tokens INT DEFAULT 0,
    latency_ms INT DEFAULT 0,
    cost_usd NUMERIC(6, 4) DEFAULT 0.0000,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------
-- INDEXES FOR PERFORMANCE
-- ------------------------------------------
CREATE INDEX IF NOT EXISTS idx_profiles_org_id ON public.profiles(org_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_org_id ON public.campaigns(org_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON public.campaigns(status);
CREATE INDEX IF NOT EXISTS idx_campaign_assets_campaign_id ON public.campaign_assets(campaign_id);
CREATE INDEX IF NOT EXISTS idx_ai_usage_logs_user_id ON public.ai_usage_logs(user_id);

-- ------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------
ALTER TABLE public.organisations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_usage_logs ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view profiles in their organisation
CREATE POLICY profiles_org_select_policy ON public.profiles
    FOR SELECT USING (org_id IN (
        SELECT org_id FROM public.profiles WHERE id = auth.uid()
    ));

-- Campaigns: Tenant isolation
CREATE POLICY campaigns_tenant_isolation ON public.campaigns
    FOR ALL USING (org_id IN (
        SELECT org_id FROM public.profiles WHERE id = auth.uid()
    ));

-- Assets: Isolation via Campaign
CREATE POLICY campaign_assets_tenant_isolation ON public.campaign_assets
    FOR ALL USING (campaign_id IN (
        SELECT id FROM public.campaigns WHERE org_id IN (
            SELECT org_id FROM public.profiles WHERE id = auth.uid()
        )
    ));

-- ------------------------------------------
-- SEED DATA FOR DEMO / INITIAL SETUP
-- ------------------------------------------
INSERT INTO public.organisations (id, name, plan_tier) 
VALUES ('11111111-1111-1111-1111-111111111111', 'Acme Growth Labs', 'enterprise')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (id, org_id, email, full_name, role)
VALUES 
('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'admin@marketingai.com', 'Alex Rivera (Admin)', 'admin'),
('33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'sarah@acme.com', 'Sarah Chen (Growth Lead)', 'manager')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.campaigns (id, org_id, created_by, title, product_name, product_description, goal, tone, status, ai_score)
VALUES
('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'Summer SaaS Launch Drip', 'Antigravity Suite', 'AI pair programming platform for rapid application building', 'Product Launch', 'Bold & Technical', 'active', 9.4),
('55555555-5555-5555-5555-555555555555', '11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'Q3 Retargeting Meta Ads', 'FlowMetrics Analytics', 'Real-time customer analytics tool for e-commerce', 'Lead Generation', 'Urgent & Results-Driven', 'draft', 8.8)
ON CONFLICT (id) DO NOTHING;
