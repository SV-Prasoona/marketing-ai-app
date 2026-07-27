# 📋 Marketing AI — Product Requirements Document (PRD)

## 1. Document Overview
- **Product Name**: Marketing AI (Multi-Channel AI Marketing SaaS)
- **Version**: 1.0.0
- **Status**: Approved for Implementation

---

## 2. Product Summary & Objectives
Marketing AI equips businesses and growth marketers with an automated campaign creation suite powered by Google Gemini AI. It converts simple inputs into complete multi-channel marketing campaigns including search ads, social content, email sequences, and customer persona breakdowns.

---

## 3. User Persona Profiles

| Persona | Role | Primary Goal | Key Pain Point |
|---|---|---|---|
| **Sarah Chen** | SaaS Growth Lead | Rapidly test new ad messaging across channels | Takes 3+ days to get ad copy from copywriters |
| **Marcus Vance** | Digital Agency Owner | Scale client deliverables without hiring more staff | Inconsistent quality across junior team members |
| **Elena Rostova** | E-Commerce Founder | Generate email drip sequences for product launches | Doesn't know how to write converting copywriting |

---

## 4. Detailed Functional Requirements

### 4.1 Authentication & User Roles (RBAC)
- **FR-1.1**: User registration with email/password and social login support.
- **FR-1.2**: User roles: `admin` (full system control), `manager` (create/edit/delete campaigns), `creator` (create campaigns), `viewer` (read-only access).
- **FR-1.3**: Organization workspace multi-tenancy.

### 4.2 AI Campaign Generator Wizard
- **FR-2.1**: Step-by-step form:
  - Product name, target audience, key value propositions.
  - Channel selection: Google Ads, Meta Ads, Email Sequence, LinkedIn, Twitter/X.
  - Tone options: Professional, Witty, High Energy, Urgent, Technical.
- **FR-2.2**: Integration with Google Gemini 2.5 Flash with structured JSON output schema.
- **FR-2.3**: Editable results view allowing quick tweaks, copy-to-clipboard, and JSON export.

### 4.3 Analytics & Dashboard
- **FR-3.1**: Display active campaigns count, total assets generated, estimated CTR scores, and estimated conversion rates.
- **FR-3.2**: Interactive ROI Calculator tool.

### 4.4 Admin Panel
- **FR-4.1**: User management list with role switching.
- **FR-4.2**: Token usage monitoring (Gemini API token counts and cost estimation).
- **FR-4.3**: System status indicators and configuration controls.

---

## 5. Non-Functional Requirements
- **Performance**: Campaign generation response time < 5 seconds.
- **Security**: Supabase RLS policies enforced on all database queries.
- **Aesthetics**: Glassmorphism dark mode with WCAG AA contrast standards.
