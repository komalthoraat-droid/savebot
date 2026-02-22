# Social Saver Bot – Turn Instagram Saves into Searchable Knowledge

A production-ready bot that accepts social media links via WhatsApp, extracts content, analyzes it with Gemini AI, and organizes it into a glassmorphic React dashboard.

## Tech Stack
- **Backend:** FastAPI (Python)
- **WhatsApp:** Twilio Webhook
- **AI:** Google Gemini API
- **Database:** MongoDB Atlas
- **Frontend:** React + TailwindCSS

## Project Structure
```text
backend/     - FastAPI application, services for extraction and AI categorization.
frontend/    - React dashboard with search and glassmorphism.
```

## Setup Instructions

### Backend Setup
1. Navigate to `backend/`
2. Create a virtual environment: `python -m venv venv`
3. Activate:
   - Windows: `venv\Scripts\activate`
   - Unix/macOS: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Setup `.env` (copied from `.env.example`)
6. Run: `uvicorn main:app --reload`

### Frontend Setup
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`

## ✨ Features
- **WhatsApp Integration**: High-speed ingestion of links via Twilio Webhook.
- **AI Content Extraction**: Deep extraction and analysis of social media links (Instagram, YouTube, Blogs).
- **Gemini AI Categorization**: Automated summarization, keyword extraction, and sentiment-aware categorization.
- **Minimalist PRO Dashboard**: A premium, "funded startup" look with glassmorphism, noise textures, and smooth animations.
- **Cross-Platform**: Fully responsive design for mobile and desktop.

## 🧪 Testing & Verification
To verify the bot's functionality as a "judge" or reviewer, follow these steps:

### 1. Verification of E2E Flow (WhatsApp Simulation)
Run the following command in your terminal while the backend is running to simulate a message arriving from WhatsApp:

```powershell
curl.exe -X POST http://localhost:8000/webhook/twilio `
  -H "Content-Type: application/x-www-form-urlencoded" `
  -d "From=whatsapp:+1234567890" `
  -d "Body=https://youtube.com/shorts/KF_1-EtP_0E?si=DFZ3Rl_uJaPSOkvd"
```

### 2. Check the Dashboard
- Open `http://localhost:5173` in your browser.
- You should see the simulated YouTube short appear instantly in the **Other** or **AI Processing** category.
- Explore the **Search** and **Category Filters** to see the real-time AI organization.

## 🚀 Deployment
This bot is designed for easy containerization and deployment to platforms like Heroku, Render, or Railway.

