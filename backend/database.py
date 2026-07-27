import logging
from typing import Dict, Any, List

logger = logging.getLogger(__name__)

# In-memory mock database store for instant execution & demo mode
MOCK_DB = {
    "organisations": [
        {"id": "org-1", "name": "Acme Growth Labs", "plan_tier": "enterprise"}
    ],
    "profiles": [
        {"id": "usr-1", "org_id": "org-1", "email": "admin@marketingai.com", "full_name": "Alex Rivera", "role": "admin"},
        {"id": "usr-2", "org_id": "org-1", "email": "sarah@acme.com", "full_name": "Sarah Chen", "role": "manager"}
    ],
    "campaigns": [
        {
            "id": "cmp-101",
            "title": "Summer SaaS Launch Drip",
            "product_name": "Antigravity Cloud",
            "product_description": "AI-powered cloud development workspace for rapid coding",
            "target_audience": "Software Engineers & Tech Leads",
            "goal": "Product Launch",
            "tone": "Bold & Technical",
            "status": "active",
            "ai_score": 9.4,
            "created_at": "2026-07-25T10:00:00Z"
        },
        {
            "id": "cmp-102",
            "title": "Q3 Retargeting Meta Ads",
            "product_name": "FlowMetrics Analytics",
            "product_description": "Real-time customer analytics tool for e-commerce stores",
            "target_audience": "E-commerce Founders",
            "goal": "Lead Generation",
            "tone": "Urgent & Results-Driven",
            "status": "draft",
            "ai_score": 8.8,
            "created_at": "2026-07-26T14:30:00Z"
        }
    ],
    "token_logs": [
        {"id": "log-1", "model": "gemini-2.5-flash", "tokens": 1240, "latency_ms": 1420, "cost": 0.0024, "created_at": "2026-07-27T09:12:00Z"},
        {"id": "log-2", "model": "gemini-2.5-flash", "tokens": 980, "latency_ms": 1150, "cost": 0.0019, "created_at": "2026-07-27T11:45:00Z"}
    ]
}

class Database:
    @staticmethod
    def get_campaigns() -> List[Dict[str, Any]]:
        return MOCK_DB["campaigns"]

    @staticmethod
    def add_campaign(campaign: Dict[str, Any]) -> Dict[str, Any]:
        MOCK_DB["campaigns"].insert(0, campaign)
        return campaign

    @staticmethod
    def get_profiles() -> List[Dict[str, Any]]:
        return MOCK_DB["profiles"]

    @staticmethod
    def get_token_logs() -> List[Dict[str, Any]]:
        return MOCK_DB["token_logs"]

db = Database()
