#!/usr/bin/env bash
# ========================================================
# Voice Saathi - One-Click Application Launcher
# ========================================================

set -e

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR/backend"

echo "=========================================================="
echo "   🎙️  VOICE SAATHI – AI VOICE ASSISTANT FOR INDIA"
echo "   आवाज़ आपकी, साथी हमारा | Made for Bharat 🇮🇳"
echo "=========================================================="

# Check Python installation
if ! command -v python3 &> /dev/null; then
    echo "[!] Python 3 is not installed or not in PATH."
    exit 1
fi

echo "[*] Launching Voice Saathi FastAPI Backend..."
echo "[*] Access application in browser: http://localhost:8000"
echo "[*] REST API documentation:        http://localhost:8000/docs"
echo "=========================================================="

python3 -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
