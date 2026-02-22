from pydantic import BaseModel, Field
from datetime import datetime
from typing import List, Optional

class SaveItem(BaseModel):
    user_id: str
    original_url: str
    content_type: str  # instagram, twitter, blog
    platform: str
    title: str
    extracted_text: str
    summary: str
    category: str  # Fitness, Coding, Food, Travel, Design, Other
    keywords: List[str]
    preview_image: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class SaveItemResponse(SaveItem):
    id: str = Field(alias="_id")

    class Config:
        populate_by_name = True
