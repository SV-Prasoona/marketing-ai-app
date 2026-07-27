import os
import json
import httpx
import logging
from typing import Dict, Any
from config import settings

logger = logging.getLogger(__name__)

class GeminiService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"

    async def generate_campaign(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        """
        Generates multi-channel marketing campaigns using Gemini 2.5 Flash API or mock engine fallback.
        """
        product_name = payload.get("product_name", "Product")
        description = payload.get("description", "")
        target_audience = payload.get("target_audience", "General Audience")
        goal = payload.get("goal", "Brand Awareness")
        tone = payload.get("tone", "Professional")
        channels = payload.get("channels", ["google_ads", "meta_ads", "email_drip", "linkedin"])

        if not self.api_key or self.api_key.strip() == "":
            logger.info("No GEMINI_API_KEY provided. Using intelligent fallback campaign generation.")
            return self._generate_fallback(product_name, description, target_audience, goal, tone, channels)

        prompt = f"""
        Act as a world-class CMO and copywriter. Generate a multi-channel marketing campaign in JSON format.
        
        Product Name: {product_name}
        Description: {description}
        Target Audience: {target_audience}
        Campaign Goal: {goal}
        Tone of Voice: {tone}
        Requested Channels: {', '.join(channels)}
        
        Respond STRICTLY with a valid JSON object following this schema:
        {{
            "title": "Catchy Campaign Name",
            "ai_score": 9.4,
            "target_persona_summary": {{
                "key_pain_points": ["Pain 1", "Pain 2"],
                "core_desires": ["Desire 1", "Desire 2"],
                "buying_trigger": "Primary psychological trigger"
            }},
            "google_ads": {{
                "headlines": ["Headline 1", "Headline 2", "Headline 3"],
                "descriptions": ["Description line 1", "Description line 2"]
            }},
            "meta_ads": {{
                "primary_text": "Engaging social copy with emojis",
                "headline": "Ad Headline",
                "call_to_action": "Sign Up"
            }},
            "email_drip": [
                {{
                    "step": 1,
                    "subject": "Subject line 1",
                    "preview": "Preview line 1",
                    "body": "Email body line 1...",
                    "trigger_delay": "Immediate"
                }},
                {{
                    "step": 2,
                    "subject": "Subject line 2",
                    "preview": "Preview line 2",
                    "body": "Email body line 2...",
                    "trigger_delay": "2 Days Later"
                }}
            ],
            "linkedin": {{
                "post_content": "Thought leadership post content...",
                "hashtags": ["#AI", "#Growth", "#Tech"]
            }}
        }}
        """

        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    f"{self.endpoint}?key={self.api_key}",
                    json={
                        "contents": [{"parts": [{"text": prompt}]}],
                        "generationConfig": {
                            "temperature": 0.7,
                            "responseMimeType": "application/json"
                        }
                    }
                )
                
                if response.status_code == 200:
                    data = response.json()
                    raw_text = data["candidates"][0]["content"]["parts"][0]["text"]
                    return json.loads(raw_text)
                else:
                    logger.error(f"Gemini API Error {response.status_code}: {response.text}")
                    return self._generate_fallback(product_name, description, target_audience, goal, tone, channels)

        except Exception as e:
            logger.error(f"Exception calling Gemini API: {str(e)}")
            return self._generate_fallback(product_name, description, target_audience, goal, tone, channels)

    def _generate_fallback(self, product, desc, audience, goal, tone, channels) -> Dict[str, Any]:
        """High quality mock generator for seamless offline execution and testing"""
        return {
            "title": f"{product} — {goal} Campaign",
            "ai_score": 9.4,
            "target_persona_summary": {
                "key_pain_points": [
                    f"Spending too much time managing manual workflows for {product}",
                    "Low conversion rates from generic marketing templates",
                    "Difficulty scaling asset creation across multiple channels"
                ],
                "core_desires": [
                    "Automate campaign asset generation with AI precision",
                    "Achieve higher click-through rates and ROI",
                    "Maintain brand voice consistency seamlessly"
                ],
                "buying_trigger": f"Needs a proven, fast solution to achieve {goal} for {audience} with a {tone} tone."
            },
            "google_ads": {
                "headlines": [
                    f"Try {product} Today",
                    f"Automated {goal}",
                    f"Top Choice for {audience}"
                ],
                "descriptions": [
                    f"Supercharge your growth with {product}. Tailored for {audience} seeking immediate results.",
                    f"Transform your workflow in seconds. Experience {product} with high converting features."
                ]
            },
            "meta_ads": {
                "primary_text": f"🚀 Ready to take your marketing to the next level with {product}?\n\nBuilt specifically for {audience}, {product} helps you achieve {goal} effortless with a {tone.lower()} approach.",
                "headline": f"Unlock Next-Gen Results with {product}",
                "call_to_action": "Get Started Free"
            },
            "email_drip": [
                {
                    "step": 1,
                    "subject": f"Welcome to {product} — Here's how to get started 🚀",
                    "preview": f"Discover how {product} solves your key challenges.",
                    "body": f"Hi there,\n\nWelcome to {product}! We built this platform to help {audience} achieve {goal} faster than ever.\n\nHere is what you can expect:\n- Instant AI campaign generation\n- Optimized multi-channel messaging\n- Enterprise data security\n\nClick below to access your workspace now!",
                    "trigger_delay": "Immediate"
                },
                {
                    "step": 2,
                    "subject": f"3 Ways {product} boost your performance",
                    "preview": "See the exact strategy inside...",
                    "body": f"Hi again,\n\nDid you know that teams using {product} report a 40% increase in campaign speed?\n\nWhether your goal is {goal} or expanding reach, our intelligent engine delivers tailor-made assets.\n\nLet's build your next campaign today!",
                    "trigger_delay": "2 Days Later"
                }
            ],
            "linkedin": {
                "post_content": f"Excited to announce our latest strategic focus around {product}! 🎉\n\nIn today's fast-moving environment, {audience} need tools that adapt instantly. With a focus on {goal}, {product} bridges the gap between idea and execution.\n\nWhat strategies are you using this quarter to stay ahead?",
                "hashtags": ["#MarketingAI", "#Innovation", "#GrowthHacking", f"#{product.replace(' ', '')}"]
            }
        }

gemini_service = GeminiService()
