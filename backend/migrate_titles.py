import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
import ai_service
import json

load_dotenv()

async def migrate():
    print("🚀 Starting Retroactive Title Migration...")
    
    # Connect
    client = AsyncIOMotorClient(os.getenv("MONGODB_URI"))
    db = client.get_database("social_saver")
    collection = db.get_collection("saves")
    
    # Find all items missing a title OR with the placeholder
    query = {
        "$or": [
            {"title": {"$exists": False}},
            {"title": "Untitled Insight"},
            {"title": "New Saved Item"},
            {"summary": {"$regex": "unable to summarize", "$options": "i"}}
        ]
    }
    
    items = await collection.find(query).to_list(1000)
    print(f"Found {len(items)} items needing repair.")
    
    for idx, item in enumerate(items):
        item_id = item["_id"]
        # Use extracted text if available, otherwise original_url
        content = item.get("extracted_text") or item.get("original_url") or "Unknown content"
        
        print(f"[{idx+1}/{len(items)}] Repairing {item_id}...")
        
        try:
            ai_data = await ai_service.analyze_content(content)
            
            # Update the document with all fresh AI data
            update_fields = {
                "title": ai_data.get("title", "Insight Snapshot"),
                "summary": ai_data.get("summary", "No summary available."),
                "category": ai_data.get("category", "Other"),
                "keywords": ai_data.get("keywords", [])
            }
            
            await collection.update_one(
                {"_id": item_id},
                {"$set": update_fields}
            )
            print(f"✅ Repaired: {update_fields['title']}")
        except Exception as e:
            print(f"❌ Failed to repair {item_id}: {e}")
            
    print("\n✨ Migration complete!")
    client.close()

if __name__ == "__main__":
    asyncio.run(migrate())
