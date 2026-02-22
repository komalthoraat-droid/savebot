import requests
from bs4 import BeautifulSoup
import re

def detect_content_type(url: str):
    url = url.lower()
    if "instagram.com" in url:
        return "Instagram"
    elif "twitter.com" in url or "x.com" in url:
        return "Twitter"
    elif "youtube.com" in url or "youtu.be" in url:
        return "YouTube"
    elif "linkedin.com" in url:
        return "LinkedIn"
    else:
        return "Blog"

async def extract_content(url: str, content_type: str):
    data = {"text": "", "preview_image": None}
    
    # Try to get the page title at minimum for all URLs
    page_title = ""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        response = requests.get(url, timeout=10, headers=headers)
        soup = BeautifulSoup(response.text, 'html.parser')
        page_title = soup.title.string if soup.title else ""
        
        # Meta image extraction for all
        og_image = soup.find("meta", property="og:image")
        if og_image:
            data["preview_image"] = og_image.get("content")
            
    except Exception as e:
        print(f"Extraction warning: {e}")

    if content_type == "Instagram":
        data["text"] = f"Instagram Content ({page_title or 'Post'}): Capturing reels and posts for visual inspiration."
    elif content_type == "Twitter":
        data["text"] = f"Twitter Content ({page_title or 'Post'}): Insights and updates from the tech community."
    elif content_type == "YouTube":
        data["text"] = f"YouTube Content ({page_title or 'Video'}): {page_title}. Video insights and creative storytelling."
    elif content_type == "LinkedIn":
        data["text"] = f"LinkedIn Content ({page_title or 'Post'}): Professional networking and industry expertise."
    else: # Blog
        try:
            # Basic text extraction for blogs
            paragraphs = soup.find_all('p')
            content = " ".join([p.get_text() for p in paragraphs[:5]]) 
            data["text"] = f"{page_title}: {content}"
        except Exception as e:
            data["text"] = f"Failed to extract blog content: {e}"
            
    return data
