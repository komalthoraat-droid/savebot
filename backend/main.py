from fastapi import FastAPI, Request, Form
from fastapi.middleware.cors import CORSMiddleware
import models
import db_service
import ai_service
import extractor_service
from twilio.twiml.messaging_response import MessagingResponse

app = FastAPI(title="Social Saver Bot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/webhook/twilio")
async def twilio_webhook(From: str = Form(...), Body: str = Form(...)):
    url = Body.strip()
    platform = extractor_service.detect_content_type(url)
    
    # Process
    extractor_data = await extractor_service.extract_content(url, platform)
    extracted_text = extractor_data["text"]
    preview_image = extractor_data["preview_image"]
    
    ai_data = await ai_service.analyze_content(extracted_text)
    
    # Save to DB
    from datetime import datetime
    save_data = {
        "user_id": From,
        "original_url": url,
        "content_type": platform.lower(), # Keep for legacy consistency if needed
        "platform": platform,
        "title": ai_data.get("title", "New Saved Item"),
        "extracted_text": extracted_text,
        "summary": ai_data.get("summary", ""),
        "category": ai_data.get("category", "Other"),
        "keywords": ai_data.get("keywords", []),
        "preview_image": preview_image,
        "created_at": datetime.utcnow()
    }
    
    await db_service.save_item(save_data)
    
    # Reply
    title = ai_data.get('title', 'New Insight')
    category = ai_data.get('category', 'Other')
    
    resp = MessagingResponse()
    resp.message(f"✅ *Saved to Vault!*\n\n*Title:* {title}\n*Category:* {category}")
    return str(resp)

@app.get("/api/saves")
async def get_saves(category: str = None, search: str = None):
    return await db_service.get_all_saves(category, search)

@app.get("/api/saves/random")
async def get_random():
    return await db_service.get_random_save()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
