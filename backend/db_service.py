import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")
client = AsyncIOMotorClient(MONGODB_URI)
db = client.get_database("social_saver")
saves_collection = db.get_collection("saves")

async def save_item(item_data: dict):
    result = await saves_collection.insert_one(item_data)
    return str(result.inserted_id)

async def get_all_saves(category: str = None, search: str = None):
    query = {}
    if category and category != "All":
        query["category"] = category
    
    if search:
        query["$or"] = [
            {"extracted_text": {"$regex": search, "$options": "i"}},
            {"summary": {"$regex": search, "$options": "i"}},
            {"keywords": {"$regex": search, "$options": "i"}}
        ]
    
    cursor = saves_collection.find(query).sort("created_at", -1)
    saves = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        saves.append(doc)
    return saves

async def get_random_save():
    pipeline = [{"$sample": {"size": 1}}]
    cursor = saves_collection.aggregate(pipeline)
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        return doc
    return None
