import os
import google.generativeai as genai
from dotenv import load_dotenv
import json

load_dotenv()

# genai.configure moved inside analyze_content to ensure it's fresh if needed, or kept at module level
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model_instance = None

def get_model():
    global model_instance
    if model_instance:
        return model_instance
        
    try:
        raw_models = list(genai.list_models())
        print(f"DEBUG Discovered {len(raw_models)} total models")
        
        models = [m for m in raw_models if 'generateContent' in m.supported_generation_methods]
        if models:
            # Prefer 1.5 flash, then pro, then any
            for preferred in ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-pro']:
                for m in models:
                    if preferred in m.name:
                        print(f"DEBUG Selecting preferred model: {m.name}")
                        model_instance = genai.GenerativeModel(m.name)
                        return model_instance
            
            print(f"DEBUG Using first available model: {models[0].name}")
            model_instance = genai.GenerativeModel(models[0].name)
            return model_instance
    except Exception as e:
        print(f"DEBUG Model discovery error: {e}")
    
    # Fallback to a generally stable name if discovery fails
    model_instance = genai.GenerativeModel('gemini-1.5-flash')
    return model_instance

async def analyze_content(text: str):
    raw_models = []
    try:
        raw_models = [m.name for m in genai.list_models() if 'generateContent' in m.supported_generation_methods]
    except Exception as e:
        print(f"DEBUG Model list error: {e}")
        raw_models = ['models/gemini-1.5-flash', 'models/gemini-pro']

    # Sort to put preferred models first
    preferred_order = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-2.0-flash', 'gemini-pro']
    sorted_models = []
    for p in preferred_order:
        for m in raw_models:
            if p in m:
                sorted_models.append(m)
                raw_models.remove(m)
    sorted_models.extend(raw_models) # Add the rest
    
    prompt = f"""
    Analyze the following content and provide:
    1. Title: A catchy, professional title (max 8 words)
    2. Category: One of (Fitness, Coding, Food, Travel, Design, Other)
    3. Summary: A 1-2 sentence preview that captures the essence of the content.
    4. Keywords: 3-5 relevant keywords for searchability.

    Content: {text}

    Return ONLY a JSON object with keys: "title", "category", "summary", "keywords" (list).
    """
    
    for model_name in sorted_models:
        try:
            target_model = genai.GenerativeModel(model_name)
            response = target_model.generate_content(prompt)
            
            # Simple JSON extraction from response
            text_response = response.text.replace('```json', '').replace('```', '').strip()
            data = json.loads(text_response)
            return data
        except Exception as e:
            err_msg = str(e)
            if "429" in err_msg or "404" in err_msg or "403" in err_msg:
                continue # Try next model
            print(f"AI Analysis Error with {model_name}: {err_msg}")
            break # Fatal error
            
    # Final Fallback
    return {
        "title": "New Saved Item",
        "category": "Other",
        "summary": "AI was unable to summarize this content (Quota/Model Error).",
        "keywords": ["social", "saved"]
    }
