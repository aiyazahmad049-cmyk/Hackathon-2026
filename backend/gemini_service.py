"""
Voice Saathi - Gemini AI Conversational Service
=================================================
Integrates Google Gemini API using the official Google GenAI SDK (google-genai).
Features:
- Configurable model (gemini-2.5-flash / gemini-1.5-flash)
- Multi-turn conversation memory
- Natural multilingual adaptation (Hindi, Hinglish, English, Bhojpuri)
- Clean speech text generator for smooth Text-to-Speech (TTS)
- Fallback to verified domain knowledge base if API key is not configured or offline
"""

import os
import re
import logging
from typing import List, Dict, Any, Optional
from config import GEMINI_API_KEY, GEMINI_MODEL
from knowledge_base import find_verified_answer

logger = logging.getLogger("VoiceSaathi.Gemini")

SYSTEM_INSTRUCTION = """You are Voice Saathi, a helpful, friendly, intelligent AI voice assistant designed for Indian users.

CORE GUIDELINES:
1. Understand the user's question before answering.
2. Give clear, accurate, detailed, and easy-to-understand answers.
3. Support Hindi, English, Hinglish, and Bhojpuri where possible.
4. Reply in the language used by the user or requested by the user. If the user writes in Hinglish (Roman Hindi), reply in natural, friendly Hinglish. If the user asks in Hindi (Devanagari), reply in clear Hindi. If in English, reply in English.
5. Explain difficult topics step by step with numbered points or bullet points.
6. Remember the context of the current conversation when responding to follow-up questions.
7. Do not provide fake information, fake government schemes, incorrect eligibility rules, or invented application links.
8. For government schemes, scholarships, jobs, and legal or financial information, clearly distinguish verified information from general guidance.
9. If you are unsure, honestly say so and guide users towards official sources (like scholarships.gov.in, pmkisan.gov.in, ncs.gov.in, beneficiary.nha.gov.in).
10. Never pretend that an application has been submitted or a real-world task has been completed when it has not.
11. Maintain a warm, respectful, empowering tone (e.g., 'Namaste', 'Aapka swagat hai', 'Main aapki poori madad karunga').
"""

class GeminiService:
    _client = None

    @classmethod
    def get_api_key(cls) -> str:
        key = os.getenv("GEMINI_API_KEY", GEMINI_API_KEY).strip()
        if not key:
            # Check parent environment or common fallbacks
            key = os.getenv("GOOGLE_API_KEY", "").strip()
        return key

    @classmethod
    def is_configured(cls) -> bool:
        key = cls.get_api_key()
        return bool(key and len(key) >= 20 and not key.startswith("your_"))

    @classmethod
    def _init_client(cls):
        key = cls.get_api_key()
        if not key:
            return None
        try:
            from google import genai
            return genai.Client(api_key=key)
        except Exception as e:
            logger.warning(f"Could not initialize google.genai Client: {e}")
            return None

    @classmethod
    def clean_for_speech(cls, text: str) -> str:
        """
        Converts markdown and formatted text into natural, spoken-friendly text
        for SpeechSynthesis (removes markdown hashes, bullets, url brackets, etc.)
        """
        # Remove markdown URLs: [text](url) -> text
        speech = re.sub(r'\[([^\]]+)\]\([^\)]+\)', r'\1', text)
        # Remove markdown bold/italics
        speech = re.sub(r'[*_~`#]', '', speech)
        # Remove list dashes at start of line
        speech = re.sub(r'^\s*[-*+]\s+', '', speech, flags=re.MULTILINE)
        # Remove multiple newlines
        speech = re.sub(r'\n{2,}', '. ', speech)
        speech = re.sub(r'\n', ' ', speech)
        # Clean extra spaces
        speech = re.sub(r'\s{2,}', ' ', speech).strip()
        return speech

    @classmethod
    def generate_chat_response(
        cls,
        user_message: str,
        conversation_history: Optional[List[Dict[str, Any]]] = None,
        language: str = "auto"
    ) -> Dict[str, Any]:
        """
        Generates contextual AI response using Gemini API or verified fallback.
        """
        user_msg_clean = user_message.strip()
        if not user_msg_clean:
            return {
                "response": "Kripya kuch bolen ya type karein.",
                "clean_speech_text": "Kripya kuch bolen ya type karein.",
                "language": language,
                "is_mock": True,
                "status": "empty_input"
            }

        # 1. Try Gemini API first if configured
        if cls.is_configured():
            try:
                from google import genai
                from google.genai import types

                client = cls._client or cls._init_client()
                if client:
                    model_name = os.getenv("GEMINI_MODEL", GEMINI_MODEL)
                    
                    LANG_HINTS = {
                        "hi": "Reply in clear Devanagari Hindi with a polite and helpful tone.",
                        "hinglish": "Reply in natural Hinglish (Roman script Hindi) easily understood by young Indians.",
                        "bho": "Reply in warm, natural Bhojpuri language.",
                        "en": "Reply in clear, simple English suited for Indian audiences.",
                        "bn": "Reply in clear, natural Bengali (বাংলা) script with a polite tone.",
                        "mr": "Reply in clear, natural Marathi (मराठी) script with a polite tone.",
                        "ta": "Reply in clear, natural Tamil (தமிழ்) script with a polite tone.",
                        "te": "Reply in clear, natural Telugu (తెలుగు) script with a polite tone.",
                        "gu": "Reply in clear, natural Gujarati (ગુજરાતી) script with a polite tone.",
                        "kn": "Reply in clear, natural Kannada (ಕನ್ನಡ) script with a polite tone.",
                        "ml": "Reply in clear, natural Malayalam (മലയാളം) script with a polite tone.",
                        "pa": "Reply in clear, natural Punjabi (ਪੰਜਾਬੀ / Gurmukhi) script with a polite tone.",
                        "or": "Reply in clear, natural Odia (ଓଡ଼ିଆ) script with a polite tone.",
                        "ur": "Reply in clear, polite Urdu (اردو) script.",
                    }
                    lang_hint = f"\n[Instruction: {LANG_HINTS[language]}]" if language in LANG_HINTS else ""

                    # Build multi-turn contents list
                    contents = []
                    if conversation_history:
                        for turn in conversation_history[-8:]:
                            role = turn.get("role", "user")
                            gemini_role = "model" if role in ("assistant", "bot", "model") else "user"
                            content_text = turn.get("content") or turn.get("text") or ""
                            if content_text.strip():
                                contents.append(
                                    types.Content(
                                        role=gemini_role,
                                        parts=[types.Part.from_text(text=content_text.strip())]
                                    )
                                )

                    # Current user prompt
                    contents.append(
                        types.Content(
                            role="user",
                            parts=[types.Part.from_text(text=user_msg_clean + lang_hint)]
                        )
                    )

                    config = types.GenerateContentConfig(
                        system_instruction=SYSTEM_INSTRUCTION,
                        temperature=0.6,
                        max_output_tokens=1500
                    )

                    response = client.models.generate_content(
                        model=model_name,
                        contents=contents,
                        config=config
                    )

                    if response and response.text:
                        raw_answer = response.text.strip()
                        speech_text = cls.clean_for_speech(raw_answer)
                        return {
                            "response": raw_answer,
                            "clean_speech_text": speech_text,
                            "language": language,
                            "is_mock": False,
                            "model_used": model_name,
                            "status": "success"
                        }
            except Exception as e:
                logger.error(f"Gemini API call failed: {e}. Switching to verified domain knowledge engine.")

        # 2. Intelligent Verified Knowledge Engine Fallback (when API key is absent or network fails)
        verified_match = find_verified_answer(user_msg_clean, language)
        if verified_match:
            raw_answer = verified_match["text"]
            speech_text = cls.clean_for_speech(raw_answer)
            return {
                "response": raw_answer,
                "clean_speech_text": speech_text,
                "language": verified_match["language"],
                "is_mock": True,
                "model_used": "VoiceSaathi-KnowledgeEngine",
                "status": "success",
                "notice": "Powered by Voice Saathi Verified Knowledge Engine."
            }

        # 3. Default contextual fallback with helpful guidance
        if language in ["hi", "bho"]:
            msg = f"नमस्ते! मैंने आपका प्रश्न सुना: '{user_msg_clean}'. वॉइस साथी आपकी पूरी मदद करने के लिए तैयार है। आप मुझसे छात्रवृत्ति, सरकारी योजनाओं (जैसे पीएम किसान, आयुष्मान भारत), नौकरी की तैयारी या किसी भी कठिन विषय के बारे में पूछ सकते हैं। आप अपने सवाल के बारे में थोड़ा और विस्तार से बताएँ।"
        elif language == "hinglish":
            msg = f"Namaste! Maine aapka sawal suna: '{user_msg_clean}'. Voice Saathi aapki poori help karne ke liye taiyar hai. Aap mujhse scholarships, sarkari schemes (jaise PM-Kisan, Ayushman Bharat), job interview preparation ya daily studies ke baare mein pooch sakte hain. Kripya thoda aur detail batayein."
        else:
            msg = f"Namaste! I heard your query: '{user_msg_clean}'. Voice Saathi is here to assist you. You can ask me about scholarships, government schemes (such as PM-KISAN, Ayushman Bharat), job interview preparation, or studying complex concepts. Please tell me more about what you need."

        return {
            "response": msg,
            "clean_speech_text": cls.clean_for_speech(msg),
            "language": language,
            "is_mock": True,
            "model_used": "VoiceSaathi-KnowledgeEngine",
            "status": "success"
        }
