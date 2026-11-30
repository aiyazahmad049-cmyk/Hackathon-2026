import os
import uuid
import logging
from datetime import datetime
from pathlib import Path
from typing import List, Optional

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from sqlalchemy.orm import Session

from config import (
    HOST,
    PORT,
    GEMINI_MODEL,
    CORS_ORIGINS,
    BASE_DIR
)
from database import engine, get_db, Base, DB_TYPE
import models
import schemas
from gemini_service import GeminiService
from knowledge_base import SUPPORTED_LANGUAGES, SUGGESTIONS

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("VoiceSaathi.API")

# Initialize database schema
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Voice Saathi - AI Voice Assistant for India API",
    description="Backend REST API for Voice Saathi: Voice-to-Text, Multilingual Indian AI conversation, and Text-to-Speech support.",
    version="1.0.0"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

FRONTEND_DIR = BASE_DIR.parent / "frontend"
ASSETS_DIR = FRONTEND_DIR / "assets"

# Mount static frontend assets if directory exists
if ASSETS_DIR.exists():
    app.mount("/assets", StaticFiles(directory=str(ASSETS_DIR)), name="assets")

if FRONTEND_DIR.exists():
    NO_CACHE_HEADERS = {"Cache-Control": "no-store, no-cache, must-revalidate"}

    # Mount frontend files (css, js)
    @app.get("/style.css")
    def get_style():
        return FileResponse(FRONTEND_DIR / "style.css", media_type="text/css", headers=NO_CACHE_HEADERS)

    @app.get("/script.js")
    def get_script():
        return FileResponse(FRONTEND_DIR / "script.js", media_type="application/javascript", headers=NO_CACHE_HEADERS)

    @app.get("/")
    def get_index():
        index_file = FRONTEND_DIR / "index.html"
        if index_file.exists():
            return FileResponse(index_file, headers=NO_CACHE_HEADERS)
        return {"message": "Voice Saathi API is running. Frontend index.html not found."}


# -------------------------------------------------------------
# REST API Endpoints
# -------------------------------------------------------------

@app.get("/api/health", response_model=schemas.HealthResponse)
def health_check():
    """Health check endpoint to verify backend status, Gemini config and DB type."""
    is_gemini_ready = GeminiService.is_configured()
    return schemas.HealthResponse(
        status="UP",
        app_name="Voice Saathi AI Assistant",
        gemini_configured=is_gemini_ready,
        model=GEMINI_MODEL,
        db_type=DB_TYPE,
        version="1.0.0",
        speech_stt_supported=True,
        speech_tts_supported=True
    )


@app.get("/api/languages", response_model=List[schemas.LanguageItem])
def get_supported_languages():
    """Returns list of supported Indian languages for voice conversation."""
    return [schemas.LanguageItem(**lang) for lang in SUPPORTED_LANGUAGES]


@app.get("/api/chat/suggestions", response_model=List[schemas.SuggestionItem])
def get_suggestions():
    """Returns curated suggested questions for Indian users across domains."""
    return [schemas.SuggestionItem(**sug) for sug in SUGGESTIONS]


@app.post("/api/chat", response_model=schemas.ChatResponse)
def chat_endpoint(request: schemas.ChatRequest, db: Session = Depends(get_db)):
    """
    Main conversational endpoint:
    - Validates user voice/text input
    - Fetches or creates conversation session
    - Executes Gemini / Domain Knowledge Engine
    - Saves user and assistant turns to database
    - Generates clean speech text for browser Text-to-Speech
    """
    msg_text = request.message.strip()
    if not msg_text:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Message cannot be empty."
        )

    # 1. Manage or create Conversation record
    conv_id = request.conversation_id
    conversation = None
    if conv_id:
        conversation = db.query(models.Conversation).filter(models.Conversation.id == conv_id).first()

    if not conversation:
        conv_id = str(uuid.uuid4())
        # Truncate message for title preview
        title_snippet = (msg_text[:35] + "...") if len(msg_text) > 35 else msg_text
        conversation = models.Conversation(
            id=conv_id,
            title=title_snippet,
            language=request.language or "hi"
        )
        db.add(conversation)
        db.commit()

    # 2. Record User Turn in DB
    user_msg_record = models.Message(
        conversation_id=conv_id,
        role="user",
        text=msg_text,
        language=request.language or "hi"
    )
    db.add(user_msg_record)
    db.commit()

    # 3. Build history from request or database
    history_turns = []
    if request.history:
        for item in request.history:
            history_turns.append({"role": item.role, "content": item.content})
    else:
        # Load from DB
        past_msgs = (
            db.query(models.Message)
            .filter(models.Message.conversation_id == conv_id)
            .order_by(models.Message.created_at.desc())
            .limit(10)
            .all()
        )
        for pm in reversed(past_msgs):
            if pm.id != user_msg_record.id:
                history_turns.append({"role": pm.role, "content": pm.text})

    # 4. Generate AI Response
    ai_result = GeminiService.generate_chat_response(
        user_message=msg_text,
        conversation_history=history_turns,
        language=request.language or "auto"
    )

    # 5. Record Assistant Turn in DB
    assistant_msg_record = models.Message(
        conversation_id=conv_id,
        role="assistant",
        text=ai_result["response"],
        language=ai_result.get("language", request.language or "hi")
    )
    db.add(assistant_msg_record)
    conversation.updated_at = datetime.utcnow()
    db.commit()

    # 6. Generate contextual follow-up chips
    followups = []
    low_text = msg_text.lower()
    if "scholarship" in low_text or "chhatravritti" in low_text:
        followups = ["Documents list batayein", "Eligibility kya hai?", "NSP par OTR kaise karein?"]
    elif "kisan" in low_text or "pm-kisan" in low_text:
        followups = ["e-KYC kaise karein?", "Land seeding kaise check karein?", "KCC loan kaise lein?"]
    elif "ayushman" in low_text:
        followups = ["5 lakh card kaise download karein?", "Neeche wale hospital ki list", "Free helpline"]
    elif "interview" in low_text or "job" in low_text:
        followups = ["Weakness question ka answer kaise dein?", "Salary expectation kya bolein?", "Resume tips"]
    elif "loan" in low_text or "mudra" in low_text or "dukan" in low_text:
        followups = ["Mudra Shishu loan ke documents", "PM SVANidhi interest rate", "Udyam certificate"]

    return schemas.ChatResponse(
        response=ai_result["response"],
        clean_speech_text=ai_result["clean_speech_text"],
        language=ai_result.get("language", request.language or "hi"),
        conversation_id=conv_id,
        timestamp=datetime.utcnow().isoformat(),
        is_mock=ai_result.get("is_mock", False),
        model_used=ai_result.get("model_used"),
        suggested_followups=followups
    )


@app.get("/api/chat/history/{conversation_id}")
def get_conversation_history(conversation_id: str, db: Session = Depends(get_db)):
    """Fetches stored message history for a given conversation session."""
    conversation = db.query(models.Conversation).filter(models.Conversation.id == conversation_id).first()
    if not conversation:
        return {"conversation_id": conversation_id, "messages": []}

    msgs = (
        db.query(models.Message)
        .filter(models.Message.conversation_id == conversation_id)
        .order_by(models.Message.created_at.asc())
        .all()
    )
    return {
        "conversation": conversation.to_dict(),
        "messages": [m.to_dict() for m in msgs]
    }


@app.get("/api/chat/conversations")
def list_conversations(db: Session = Depends(get_db)):
    """Returns list of recent conversations for the sidebar/history drawer."""
    convs = (
        db.query(models.Conversation)
        .order_by(models.Conversation.updated_at.desc())
        .limit(20)
        .all()
    )
    return [c.to_dict() for c in convs]


@app.post("/api/chat/clear")
def clear_chat_history(request: schemas.ClearRequest, db: Session = Depends(get_db)):
    """Clears message history for a conversation session."""
    conversation = db.query(models.Conversation).filter(models.Conversation.id == request.conversation_id).first()
    if conversation:
        db.query(models.Message).filter(models.Message.conversation_id == request.conversation_id).delete()
        db.delete(conversation)
        db.commit()
        return {"status": "success", "message": "Conversation history cleared successfully."}
    return {"status": "not_found", "message": "Conversation not found."}


if __name__ == "__main__":
    import uvicorn
    print(f"[*] Starting Voice Saathi backend on http://{HOST}:{PORT}")
    uvicorn.run("main:app", host=HOST, port=PORT, reload=True)
