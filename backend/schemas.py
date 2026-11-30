from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class MessageItem(BaseModel):
    role: str = Field(..., description="Role: 'user' or 'assistant'")
    content: str = Field(..., description="Message text content")

class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000, description="User spoken or typed text")
    language: Optional[str] = Field("auto", description="Language code: hi, en, hinglish, bho, auto")
    conversation_id: Optional[str] = Field(None, description="Unique conversation session ID")
    history: Optional[List[MessageItem]] = Field(default=[], description="Recent conversation turns for context")

class ChatResponse(BaseModel):
    response: str
    clean_speech_text: str
    language: str
    conversation_id: str
    timestamp: str
    is_mock: bool = False
    status: str = "success"
    model_used: Optional[str] = None
    suggested_followups: Optional[List[str]] = []

class ClearRequest(BaseModel):
    conversation_id: str

class HealthResponse(BaseModel):
    status: str
    app_name: str
    gemini_configured: bool
    model: str
    db_type: str
    version: str
    speech_stt_supported: bool = True
    speech_tts_supported: bool = True

class SuggestionItem(BaseModel):
    title: str
    prompt: str
    category: str
    category_label: str
    icon: str

class LanguageItem(BaseModel):
    code: str
    name: str
    native_name: str
    speech_code: str
    welcome_greeting: str
