# 🎙️ Voice Saathi – AI Voice Assistant for India (वॉइस साथी)
> **आवाज़ आपकी, साथी हमारा | Voice-First AI for Bharat** 🇮🇳

[![Python](https://img.shields.io/badge/Python-3.11%2B-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110%2B-009688.svg)](https://fastapi.tiangolo.com/)
[![Java](https://img.shields.io/badge/Java-21-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3%2B-6DB33F.svg)](https://spring.io/projects/spring-boot)
[![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini-4285F4.svg)](https://aistudio.google.com/)
[![Web Speech API](https://img.shields.io/badge/Web%20Speech-STT%20%2B%20TTS-purple.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

---

## 1. Project Overview & Problem Statement

**Voice Saathi** is an AI-powered voice assistant built specifically for the diverse people of India. Millions of citizens across Bharat struggle with English typing, complex legal jargon, and bureaucratic websites when trying to access vital educational, financial, or healthcare services.

**Voice Saathi bridges this digital divide** by enabling citizens to simply **speak in their native tongue**—Hindi, Hinglish, English, or Bhojpuri—and receive spoken, step-by-step guidance.

### Target Demographics:
- 🎓 **Students & Job Seekers:** Guidance on National Scholarships (NSP, PM YASASVI), document checklists, exam preparation, and interview coaching.
- 🌾 **Farmers (Kisan):** PM-KISAN ₹6,000 installment tracking, e-KYC, PM Fasal Bima Yojana, and Kisan Credit Card (KCC).
- 👵 **Elderly Citizens:** Ayushman Bharat ₹5 Lakh health insurance card, Atal Pension Yojana (APY), and Jeevan Pramaan digital life certificate.
- 🏪 **Small Shopkeepers (Dukandar) & Hawkers:** PM SVANidhi micro-credit, Pradhan Mantri Mudra Yojana, and free Udyam MSME registration.
- 🏡 **Rural & Semi-Urban Citizens:** Non-English typists seeking simple, empathetic voice-driven answers.

---

## 2. Key Features

1. 🎙️ **Natural Voice-to-Text (STT):** Powered by the browser's native Web Speech API (`SpeechRecognition`) with real-time interim transcription and Indian accent recognition.
2. 🔊 **Automated Text-to-Voice (TTS):** Responses are automatically converted to natural Indian speech (`speechSynthesis`) with customizable playback speed and pitch.
3. 🌐 **True Multilingual Support:** Seamlessly communicates in **Hindi (हिन्दी)**, **Hinglish**, **English**, and **Bhojpuri (भोजपुरी)**.
4. 🛡️ **Zero Fake Information Policy:** Adheres to strict verification rules:
   - Clearly distinguishes verified information from general advice.
   - Refers to official government portals (`scholarships.gov.in`, `pmkisan.gov.in`, `beneficiary.nha.gov.in`, `ncs.gov.in`).
   - Never invents fake schemes, non-existent links, or fictitious application completions.
5. ⚡ **Dual Backend Support:**
   - **Primary Engine:** High-performance **Python FastAPI** with official Google GenAI SDK (`google-genai`).
   - **Enterprise Alternative:** **Java 21 Spring Boot 3.x** included in `backend/voice-saathi/`.
6. 💾 **Zero-Config Database Fallback:** Automatic SQLite storage for instant plug-and-play local development, with full PostgreSQL production support.
7. 📱 **Mobile-First Responsive UI:** Clean blue & white aesthetic, animated pulsing hero microphone, live wave visualizer, follow-up chips, chat history drawer, and accessibility controls.

---

## 3. Architecture & Voice Pipeline

```
 [User Speaks]
      │
      ▼
 [Web Speech API (STT)] ──► Real-time Interim Transcription
      │
      ▼
 [Frontend POST /api/chat]
      │
      ▼
 [FastAPI / Spring Boot Backend]
      │
      ├──► Check Google Gemini API Key
      │       ├── (Configured) ──► Google Gemini API (gemini-2.5-flash)
      │       └── (Offline/Unset) ──► Verified Indian Knowledge Engine
      │
      ▼
 [Database Session Store] ──► SQLite / PostgreSQL (Messages & History)
      │
      ▼
 [JSON Response Payload]
      ├── response (Formatted Markdown)
      ├── clean_speech_text (Spoken Text without symbols)
      └── suggested_followups (Contextual Questions)
      │
      ▼
 [Frontend UI Render] ──► Markdown Parsed Bubble + Follow-up Chips
      │
      ▼
 [Web Speech API (TTS)] ──► Plays Audio: "Namaste! Bilkul..."
```

---

## 4. Project Directory Structure

```text
VoiceSaathi/
├── frontend/
│   ├── index.html              # Modern mobile-first multi-view dashboard
│   ├── style.css               # Professional blue-and-white theme & animations
│   ├── script.js               # 10-step Web Speech pipeline & REST controller
│   └── assets/
│       └── logo.svg            # Voice Saathi Indian emblem & soundwave logo
│
├── backend/
│   ├── main.py                 # FastAPI application & REST endpoints
│   ├── config.py               # Environment configuration & DB engine selector
│   ├── database.py             # SQLAlchemy setup (Postgres + SQLite fallback)
│   ├── models.py               # ORM models (Conversation, Message, Preferences)
│   ├── schemas.py              # Pydantic input/output schemas & validations
│   ├── gemini_service.py       # Google GenAI SDK integration & speech cleaner
│   ├── knowledge_base.py       # Verified Indian domain knowledge repository
│   ├── requirements.txt        # Python dependency specifications
│   │
│   └── voice-saathi/           # Alternative Spring Boot 3.x Backend
│       ├── pom.xml             # Maven build configuration
│       └── src/main/
│           ├── java/com/voicesaathi/
│           │   ├── VoiceSaathiApplication.java
│           │   ├── controller/ChatController.java
│           │   ├── service/GeminiService.java
│           │   ├── config/CorsConfig.java
│           │   └── dto/
│           └── resources/application.properties
│
├── .env.example                # Sample environment variables template
├── .gitignore                  # Production security exclusions
├── run.sh                      # One-click startup script
└── README.md                   # Complete documentation
```

---

## 5. Quick Start Guide

### Prerequisites
- Python 3.10+ (Recommended)
- Modern Web Browser (Google Chrome, Microsoft Edge, or Safari)
- *(Optional)* Free Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

---

### Running the Python Backend (Recommended)

1. **Navigate to the backend folder:**
   ```bash
   cd VoiceSaathi/backend
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment Variables (Optional):**
   ```bash
   cp ../.env.example .env
   # Open .env and add your GEMINI_API_KEY if available:
   # GEMINI_API_KEY=AIzaSy...
   ```
   > *Note:* If no API key is provided, Voice Saathi automatically activates its built-in **Verified Knowledge Engine** covering Scholarships, PM-KISAN, Ayushman Bharat, Mudra Loans, and Job Prep without failing!

4. **Start the FastAPI Server:**
   ```bash
   python3 -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

5. **Open Voice Saathi in your browser:**
   ```text
   http://localhost:8000
   ```
   *(Or simply open `VoiceSaathi/frontend/index.html` directly in your browser)*

---

### Running with Spring Boot (Alternative)

If you prefer running the Java Spring Boot backend:

```bash
cd VoiceSaathi/backend/voice-saathi
mvn spring-boot:run
```
The server will launch on `http://localhost:8080`.

---

## 6. REST API Documentation

### 1. Chat Interaction Endpoint
- **URL:** `POST /api/chat`
- **Request Body:**
  ```json
  {
    "message": "Mujhe scholarship ke liye apply karna hai. Kaise karun?",
    "language": "hinglish",
    "conversation_id": "optional-uuid-here",
    "history": []
  }
  ```
- **Response Body:**
  ```json
  {
    "response": "### 🎓 Scholarship Application Guide\n\n1. **Official Portal:** [scholarships.gov.in](https://scholarships.gov.in)...",
    "clean_speech_text": "Scholarship lene ke liye government ke official portal scholarships.gov.in par apply karein...",
    "language": "hinglish",
    "conversation_id": "3b29c994-436f-4dd7-89ef-5c7479c4a453",
    "timestamp": "2026-11-29T21:00:00Z",
    "is_mock": false,
    "suggested_followups": [
      "Documents list batayein",
      "Eligibility kya hai?",
      "NSP par OTR kaise karein?"
    ]
  }
  ```

### 2. Health & Status Endpoint
- **URL:** `GET /api/health`
- **Response Body:**
  ```json
  {
    "status": "UP",
    "app_name": "Voice Saathi AI Assistant",
    "gemini_configured": true,
    "model": "gemini-2.5-flash",
    "db_type": "sqlite",
    "version": "1.0.0",
    "speech_stt_supported": true,
    "speech_tts_supported": true
  }
  ```

### 3. Suggestions List
- **URL:** `GET /api/chat/suggestions`

### 4. Supported Languages
- **URL:** `GET /api/languages`

---

## 7. Sample cURL Commands

```bash
# 1. Health Check
curl -X GET http://localhost:8000/api/health

# 2. Ask Voice Saathi about PM-KISAN
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "PM Kisan Samman Nidhi ka paisa kaise check karein?",
    "language": "hi"
  }'

# 3. Clear Chat Session
curl -X POST http://localhost:8000/api/chat/clear \
  -H "Content-Type: application/json" \
  -d '{"conversation_id": "your-session-id"}'
```

---

## 8. Git & GitHub Deployment Instructions

To push this project to a new public GitHub repository:

```bash
# 1. Navigate to the project root
cd VoiceSaathi

# 2. Initialize Git
git init

# 3. Add files (sensitive .env is ignored automatically)
git add .

# 4. Commit
git commit -m "feat: Initial commit for Voice Saathi - AI Voice Assistant for India"

# 5. Link your GitHub repository
git branch -M main
git remote add origin https://github.com/<your-username>/VoiceSaathi.git

# 6. Push to GitHub
git push -u origin main
```

---

## 9. Security & Safety

- 🔒 **No Frontend Secrets:** API keys are never exposed in client-side HTML or JavaScript.
- 🚫 **Environment Isolation:** Secrets are isolated in `.env` and kept out of version control via `.gitignore`.
- 🛡️ **Verified Sourcing:** All scheme links point strictly to `.gov.in` and `.nic.in` authenticated domains.

---

## 10. License & Acknowledgements

Created with ❤️ for Bharat. Empowering every citizen with the power of speech and artificial intelligence.
