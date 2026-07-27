from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from typing import List, Optional
import uuid
import datetime
from services.gemini_service import gemini_service
from database import db

router = APIRouter(prefix="/campaigns", tags=["AI Campaigns"])

class CampaignGenerationSchema(BaseModel):
    product_name: str
    description: str
    target_audience: Optional[str] = "General Tech Audience"
    goal: Optional[str] = "Brand Awareness & Leads"
    tone: Optional[str] = "Bold & Professional"
    channels: Optional[List[str]] = ["google_ads", "meta_ads", "email_drip", "linkedin"]

@router.post("/generate")
async def generate_campaign(payload: CampaignGenerationSchema):
    """
    Triggers Gemini AI generation for multi-channel marketing campaigns.
    """
    try:
        ai_response = await gemini_service.generate_campaign(payload.model_dump())
        
        # Save to database
        campaign_record = {
            "id": f"cmp-{str(uuid.uuid4())[:8]}",
            "title": ai_response.get("title", f"{payload.product_name} Campaign"),
            "product_name": payload.product_name,
            "product_description": payload.description,
            "target_audience": payload.target_audience,
            "goal": payload.goal,
            "tone": payload.tone,
            "status": "active",
            "ai_score": ai_response.get("ai_score", 9.2),
            "created_at": datetime.datetime.utcnow().isoformat() + "Z",
            "assets": ai_response
        }
        
        db.add_campaign(campaign_record)
        return campaign_record

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate campaign: {str(e)}"
        )

@router.get("")
async def list_campaigns():
    """
    Fetches all campaigns.
    """
    return db.get_campaigns()

@router.get("/{campaign_id}")
async def get_campaign(campaign_id: str):
    campaigns = db.get_campaigns()
    for cmp in campaigns:
        if cmp["id"] == campaign_id:
            return cmp
    raise HTTPException(status_code=404, detail="Campaign not found")
