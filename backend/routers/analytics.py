from fastapi import APIRouter
from database import db

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/overview")
async def get_analytics_overview():
    campaigns = db.get_campaigns()
    total_campaigns = len(campaigns)
    active_campaigns = len([c for c in campaigns if c.get("status") == "active"])
    avg_score = round(sum([c.get("ai_score", 8.5) for c in campaigns]) / (total_campaigns or 1), 1)

    return {
        "total_campaigns": total_campaigns,
        "active_campaigns": active_campaigns,
        "total_assets_generated": total_campaigns * 6,
        "average_ai_score": avg_score,
        "estimated_ctr_lift": "3.8x",
        "conversion_rate_estimate": "4.6%",
        "roi_multiplier": "4.2x",
        "monthly_trend": [
            {"month": "Jan", "campaigns": 4, "conversions": 140},
            {"month": "Feb", "campaigns": 8, "conversions": 310},
            {"month": "Mar", "campaigns": 12, "conversions": 520},
            {"month": "Apr", "campaigns": 19, "conversions": 840},
            {"month": "May", "campaigns": 27, "conversions": 1260},
            {"month": "Jun", "campaigns": 34, "conversions": 1780}
        ]
    }
