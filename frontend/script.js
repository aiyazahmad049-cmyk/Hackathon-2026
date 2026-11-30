/**
 * Voice Saathi - Frontend Application Logic
 * Connects the modern SaaS UI to FastAPI + Gemini AI + Web Speech API (STT & TTS).
 */

const LANG_CONFIG = {
  hi: {
    name: 'हिन्दी',
    speechCode: 'hi-IN',
    welcomeTitle: 'नमस्ते! 🙏',
    welcomeSub: 'मैं Voice Saathi हूँ — आपका स्मार्ट AI सहायक। बोलकर या लिखकर अपना सवाल पूछें।',
    micReady: 'माइक दबाएं और बोलें',
    micListening: 'सुन रहे हैं... बोलिए',
    placeholderHome: 'या यहाँ अपना सवाल लिखें... (जैसे: स्कॉलरशिप कैसे मिलेगी?)',
    placeholderChat: 'बोल कर पूछें या यहाँ लिखें...'
  },
  hinglish: {
    name: 'Hinglish',
    speechCode: 'hi-IN',
    welcomeTitle: 'Namaste! 🙏',
    welcomeSub: 'Main Voice Saathi hoon — aapka smart AI saathi. Bolkar ya likhkar apna sawal poochein.',
    micReady: 'Mic dabayein aur bolein',
    micListening: 'Sun rahe hain... bolein',
    placeholderHome: 'Ya yahan apna sawal likhein... (e.g. Scholarship kaise milegi?)',
    placeholderChat: 'Bol kar poochein ya yahan likhein...'
  },
  en: {
    name: 'English',
    speechCode: 'en-IN',
    welcomeTitle: 'Welcome to Voice Saathi 🙏',
    welcomeSub: 'Your intelligent multilingual AI assistant. Speak naturally or type your question below.',
    micReady: 'Tap mic and speak',
    micListening: 'Listening... speak now',
    placeholderHome: 'Or type your question here... (e.g. How to apply for scholarship?)',
    placeholderChat: 'Speak or type your question here...'
  },
  bho: {
    name: 'भोजपुरी',
    speechCode: 'hi-IN',
    welcomeTitle: 'प्रणाम! 🙏',
    welcomeSub: 'हम Voice Saathi बानी — राउर स्मार्ट AI साथी। बोल के भा लिख के आपन सवाल पूछीं।',
    micReady: 'माइक दबाईं आ बोलीं',
    micListening: 'सुनत बानी... बोलीं',
    placeholderHome: 'या इहाँ आपन सवाल लिखीं... (जइसे: स्कॉलरशिप कइसे मिली?)',
    placeholderChat: 'बोल के पूछीं या इहाँ लिखीं...'
  },
  bn: {
    name: 'বাংলা',
    speechCode: 'bn-IN',
    welcomeTitle: 'নমস্কার! 🙏',
    welcomeSub: 'আমি Voice Saathi — আপনার স্মার্ট AI সহায়ক। বলুন অথবা লিখে প্রশ্ন করুন।',
    micReady: 'মাইক চাপুন এবং বলুন',
    micListening: 'শুনছি... বলুন',
    placeholderHome: 'অথবা এখানে আপনার প্রশ্ন লিখুন...',
    placeholderChat: 'বলুন বা এখানে আপনার প্রশ্ন লিখুন...'
  },
  mr: {
    name: 'मराठी',
    speechCode: 'mr-IN',
    welcomeTitle: 'नमस्कार! 🙏',
    welcomeSub: 'मी Voice Saathi आहे — तुमचा स्मार्ट AI मदतनीस. बोलून किंवा लिहून तुमचा प्रश्न विचारा.',
    micReady: 'माइक दाबा आणि बोला',
    micListening: 'ऐकत आहे... बोला',
    placeholderHome: 'किंवा येथे तुमचा प्रश्न लिहा...',
    placeholderChat: 'बोला किंवा येथे तुमचा प्रश्न लिहा...'
  },
  ta: {
    name: 'தமிழ்',
    speechCode: 'ta-IN',
    welcomeTitle: 'வணக்கம்! 🙏',
    welcomeSub: 'நான் Voice Saathi — உங்கள் AI உதவியாளர். பேசி அல்லது தட்டச்சு செய்து கேளுங்கள்.',
    micReady: 'மைக்கை அழுத்திப் பேசுங்கள்',
    micListening: 'கேட்கிறேன்... பேசுங்கள்',
    placeholderHome: 'அல்லது உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்...',
    placeholderChat: 'பேசுங்கள் அல்லது இங்கே எழுதுங்கள்...'
  },
  te: {
    name: 'తెలుగు',
    speechCode: 'te-IN',
    welcomeTitle: 'నమస్కారం! 🙏',
    welcomeSub: 'నేను Voice Saathi — మీ స్మార్ట్ AI సహాయకుడు. మాట్లాడి లేదా టైప్ చేసి అడగండి.',
    micReady: 'మైక్ నొక్కి మాట్లాడండి',
    micListening: 'వింటున్నాను... మాట్లాడండి',
    placeholderHome: 'లేదా మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...',
    placeholderChat: 'మాట్లాడండి లేదా ఇక్కడ రాయండి...'
  },
  gu: {
    name: 'ગુજરાતી',
    speechCode: 'gu-IN',
    welcomeTitle: 'નમસ્તે! 🙏',
    welcomeSub: 'હું Voice Saathi છું — તમારો સ્માર્ટ AI સાથી. બોલીને કે લખીને તમારો સવાલ પૂછો.',
    micReady: 'માઈક દબાવો અને બોલો',
    micListening: 'સાંભળી રહ્યો છું... બોલો',
    placeholderHome: 'અથવા અહીં તમારો સવાલ લખો...',
    placeholderChat: 'બોલો અથવા અહીં લખો...'
  },
  kn: {
    name: 'ಕನ್ನಡ',
    speechCode: 'kn-IN',
    welcomeTitle: 'ನಮಸ್ಕಾರ! 🙏',
    welcomeSub: 'ನಾನು Voice Saathi — ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ AI ಸಹಾಯಕ. ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ.',
    micReady: 'ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ',
    micListening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ... ಮಾತನಾಡಿ',
    placeholderHome: 'ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...',
    placeholderChat: 'ಮಾತನಾಡಿ ಅಥವಾ ಇಲ್ಲಿ ಬರೆಯಿರಿ...'
  },
  ml: {
    name: 'മലയാളം',
    speechCode: 'ml-IN',
    welcomeTitle: 'നമസ്കാരം! 🙏',
    welcomeSub: 'ഞാൻ Voice Saathi ആണ് — നിങ്ങളുടെ സ്മാർട്ട് AI സഹായി. സംസാരിക്കുകയോ ടൈപ്പ് ചെയ്യുകയോ ചെയ്യുക.',
    micReady: 'മൈക്ക് അമർത്തി സംസാരിക്കുക',
    micListening: 'കേൾക്കുന്നു... സംസാരിക്കുക',
    placeholderHome: 'അല്ലെങ്കിൽ നിങ്ങളുടെ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യുക...',
    placeholderChat: 'സംസാരിക്കുക അല്ലെങ്കിൽ ഇവിടെ എഴുതുക...'
  },
  pa: {
    name: 'ਪੰਜਾਬੀ',
    speechCode: 'pa-IN',
    welcomeTitle: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! 🙏',
    welcomeSub: 'ਮੈਂ Voice Saathi ਹਾਂ — ਤੁਹਾਡਾ ਸਮਾਰਟ AI ਸਾਥੀ। ਬੋਲ ਕੇ ਜਾਂ ਲਿਖ ਕੇ ਆਪਣਾ ਸਵਾਲ ਪੁੱਛੋ।',
    micReady: 'ਮਾਈਕ ਦਬਾਓ ਅਤੇ ਬੋਲੋ',
    micListening: 'ਸੁਣ ਰਿਹਾ ਹਾਂ... ਬੋਲੋ',
    placeholderHome: 'ਜਾਂ ਇੱਥੇ ਆਪਣਾ ਸਵਾਲ ਲਿਖੋ...',
    placeholderChat: 'ਬੋਲੋ ਜਾਂ ਇੱਥੇ ਲਿਖੋ...'
  },
  or: {
    name: 'ଓଡ଼ିଆ',
    speechCode: 'or-IN',
    welcomeTitle: 'ନମସ୍କାର! 🙏',
    welcomeSub: 'ମୁଁ Voice Saathi — ଆପଣଙ୍କ ସ୍ମାର୍ଟ AI ସାଥୀ। କହି କିମ୍ବା ଲେଖି ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।',
    micReady: 'ମାଇକ୍ ଦବାନ୍ତୁ ଏବଂ କୁହନ୍ତୁ',
    micListening: 'ଶୁଣୁଛି... କୁହନ୍ତୁ',
    placeholderHome: 'କିମ୍ବା ଏଠାରେ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ...',
    placeholderChat: 'କୁହନ୍ତୁ କିମ୍ବା ଏଠାରେ ଲେଖନ୍ତୁ...'
  },
  ur: {
    name: 'اردو',
    speechCode: 'ur-IN',
    welcomeTitle: 'آداب! 🙏',
    welcomeSub: 'میں Voice Saathi ہوں — آپ کا اسمارٹ AI ساتھی۔ بول کر یا لکھ کر اپنا سوال پوچھیں۔',
    micReady: 'مائیک دبائیں اور بولیں',
    micListening: 'سن رہا ہوں... بولیں',
    placeholderHome: 'یا یہاں اپنا سوال لکھیں...',
    placeholderChat: 'بول کر پوچھیں یا یہاں لکھیں...'
  }
};

const STORAGE_KEYS = {
  SETTINGS: 'voicesaathi_settings_v2',
  HISTORY: 'voicesaathi_history_v2'
};

const AppState = {
  currentView: 'home',
  currentLang: 'hi',
  conversationId: null,
  messages: [],
  isListening: false,
  isSpeaking: false,
  isProcessing: false,
  autoVoice: true,
  speechRate: 1.0,
  speechPitch: 1.0,
  selectedVoiceURI: 'auto',
  availableVoices: [],
  apiBaseUrl: window.location.port === '8000'
    ? window.location.origin
    : 'http://localhost:8000',
  recognition: null,
  lastUserPrompt: '',
  typingEl: null
};

const VIEW_TITLES = {
  home: 'Home',
  chat: 'AI Assistant',
  history: 'Chat History',
  schemes: 'Scheme Finder',
  simplifier: 'Doc Simplifier',
  helplines: 'India Helplines',
  settings: 'Settings',
  about: 'About Us'
};

// ═══════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

function initApp() {
  try {
    loadSettings();
    initSidebar();
    initNavigation();
    initWebSpeech();
    initTTSVoices();
    initUIListeners();
    updateLangUI(AppState.currentLang);
    applySettingsToUI();
    loadSuggestions();
    checkHealth();
    loadRecentList();
  } catch (err) {
    console.error('Voice Saathi init error:', err);
  }
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.lang && LANG_CONFIG[saved.lang]) AppState.currentLang = saved.lang;
    if (typeof saved.autoVoice === 'boolean') AppState.autoVoice = saved.autoVoice;
    if (typeof saved.speechRate === 'number') AppState.speechRate = saved.speechRate;
    if (typeof saved.speechPitch === 'number') AppState.speechPitch = saved.speechPitch;
    if (saved.selectedVoiceURI) AppState.selectedVoiceURI = saved.selectedVoiceURI;
  } catch (e) {
    console.warn('Could not load settings:', e);
  }
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({
      lang: AppState.currentLang,
      autoVoice: AppState.autoVoice,
      speechRate: AppState.speechRate,
      speechPitch: AppState.speechPitch,
      selectedVoiceURI: AppState.selectedVoiceURI
    }));
  } catch (e) {
    console.warn('Could not save settings:', e);
  }
}

function applySettingsToUI() {
  const rateSlider = document.getElementById('rateSlider');
  const rateVal = document.getElementById('rateVal');
  const pitchSlider = document.getElementById('pitchSlider');
  const pitchVal = document.getElementById('pitchVal');
  const autoVoiceToggle = document.getElementById('autoVoiceToggle');
  const chatVoiceChip = document.getElementById('chatVoiceChip');

  if (rateSlider) rateSlider.value = AppState.speechRate;
  if (rateVal) rateVal.textContent = `${AppState.speechRate.toFixed(1)}×`;
  if (pitchSlider) pitchSlider.value = AppState.speechPitch;
  if (pitchVal) pitchVal.textContent = AppState.speechPitch.toFixed(1);
  if (autoVoiceToggle) autoVoiceToggle.checked = AppState.autoVoice;
  if (chatVoiceChip) {
    chatVoiceChip.textContent = AppState.autoVoice ? '🔊 Voice On' : '🔇 Voice Off';
  }
}

// ═══════════════════════════════════════════════
// SIDEBAR & NAVIGATION
// ═══════════════════════════════════════════════

function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const hamburger = document.getElementById('hamburger');
  const closeBtn = document.getElementById('sidebarClose');

  const openSidebar = () => {
    sidebar?.classList.add('open');
    overlay?.classList.add('show');
  };

  const closeSidebar = () => {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('show');
  };

  hamburger?.addEventListener('click', openSidebar);
  closeBtn?.addEventListener('click', closeSidebar);
  overlay?.addEventListener('click', closeSidebar);
}

function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item[data-view]');
  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = item.getAttribute('data-view');
      const prompt = item.getAttribute('data-prompt');

      navItems.forEach((n) => n.classList.remove('active'));
      item.classList.add('active');

      switchView(targetView, !prompt);

      if (prompt) {
        sendMessage(prompt);
      }
    });
  });

  document.getElementById('goToAssistant')?.addEventListener('click', () => {
    switchView('chat');
  });
}

function switchView(viewId, updateNavActive = true) {
  if (!viewId) return;
  AppState.currentView = viewId;

  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const targetEl = document.getElementById(`view-${viewId}`);
  if (targetEl) targetEl.classList.add('active');

  const topnavTitle = document.getElementById('topnavTitle');
  if (topnavTitle) topnavTitle.textContent = VIEW_TITLES[viewId] || 'Voice Saathi';

  if (updateNavActive) {
    document.querySelectorAll('.nav-item[data-view]').forEach((n) => {
      const isMatch = n.getAttribute('data-view') === viewId && !n.getAttribute('data-prompt');
      n.classList.toggle('active', isMatch);
    });
  }

  // Close mobile sidebar on navigation
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('show');

  if (viewId === 'history') {
    loadRecentList();
  }
}

// ═══════════════════════════════════════════════
// LANGUAGE SWITCHING
// ═══════════════════════════════════════════════

function setLanguage(code) {
  if (!LANG_CONFIG[code]) return;
  AppState.currentLang = code;
  saveSettings();
  updateLangUI(code);
  if (AppState.recognition) {
    AppState.recognition.lang = LANG_CONFIG[code].speechCode;
  }
  showToast(`Language set to ${LANG_CONFIG[code].name}`, 'success');
}

function updateLangUI(code) {
  const cfg = LANG_CONFIG[code] || LANG_CONFIG.hi;

  const globalSelect = document.getElementById('globalLangSelect');
  if (globalSelect) globalSelect.value = code;

  const chatLangChip = document.getElementById('chatLangChip');
  if (chatLangChip) chatLangChip.textContent = cfg.name;

  document.querySelectorAll('.lang-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.getAttribute('data-lang') === code);
  });

  document.querySelectorAll('.lang-card').forEach((card) => {
    card.classList.toggle('active', card.getAttribute('data-lc') === code);
  });

  const welcomeTitle = document.getElementById('welcomeTitle');
  const welcomeSub = document.getElementById('welcomeSub');
  const micLabel = document.getElementById('micLabel');
  const homeInput = document.getElementById('homeSearchInput');
  const chatTextarea = document.getElementById('chatTextarea');

  if (welcomeTitle) welcomeTitle.textContent = cfg.welcomeTitle;
  if (welcomeSub) welcomeSub.textContent = cfg.welcomeSub;
  if (micLabel && !AppState.isListening) micLabel.textContent = cfg.micReady;
  if (homeInput) homeInput.placeholder = cfg.placeholderHome;
  if (chatTextarea) chatTextarea.placeholder = cfg.placeholderChat;
}

// ═══════════════════════════════════════════════
// WEB SPEECH API (STT & TTS)
// ═══════════════════════════════════════════════

function initWebSpeech() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn('Web Speech Recognition not supported in this browser.');
    return;
  }

  const rec = new SpeechRecognition();
  rec.continuous = false;
  rec.interimResults = true;
  rec.lang = (LANG_CONFIG[AppState.currentLang] || LANG_CONFIG.hi).speechCode;

  let finalTranscript = '';

  rec.onstart = () => {
    finalTranscript = '';
    AppState.isListening = true;
    showListeningState(true);
  };

  rec.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript;
      } else {
        interim += transcript;
      }
    }

    const display = (finalTranscript || interim || 'सुन रहे हैं...').trim();
    const interimText = document.getElementById('interimText');
    const bannerInterim = document.getElementById('bannerInterim');
    if (interimText) interimText.textContent = display;
    if (bannerInterim) bannerInterim.textContent = display;
  };

  rec.onerror = (event) => {
    AppState.isListening = false;
    showListeningState(false);

    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      const modal = document.getElementById('micModal');
      if (modal) modal.style.display = 'flex';
    } else if (event.error === 'no-speech') {
      showToast('Koi awaaz sunai nahi di. Dobara koshish karein.', 'warning');
    } else if (event.error === 'network') {
      showToast('Speech network error. Kripya internet check karein.', 'danger');
    } else if (event.error !== 'aborted') {
      showToast(`Mic error: ${event.error}`, 'danger');
    }
  };

  rec.onend = () => {
    AppState.isListening = false;
    showListeningState(false);
    const cleaned = finalTranscript.trim();
    if (cleaned) {
      handleSpeechFinal(cleaned);
    }
  };

  AppState.recognition = rec;
}

function startListening() {
  if (!AppState.recognition) {
    showToast('Aapka browser voice input support nahi karta. Chrome ya Edge use karein.', 'warning');
    return;
  }

  if (AppState.isSpeaking) {
    stopSpeaking();
  }

  if (AppState.isListening) {
    stopListening();
    return;
  }

  try {
    AppState.recognition.lang = (LANG_CONFIG[AppState.currentLang] || LANG_CONFIG.hi).speechCode;
    AppState.recognition.start();
  } catch (e) {
    console.warn('SpeechRecognition start error:', e);
    showToast('Mic start nahi ho saka. Dobara try karein.', 'warning');
  }
}

function stopListening() {
  if (AppState.recognition && AppState.isListening) {
    try {
      AppState.recognition.stop();
    } catch (e) {
      console.warn('SpeechRecognition stop error:', e);
    }
  }
  AppState.isListening = false;
  showListeningState(false);
}

function handleSpeechFinal(text) {
  if (!text) return;
  if (AppState.currentView !== 'chat') {
    switchView('chat');
  }
  sendMessage(text);
}

function showListeningState(active) {
  const heroBtn = document.getElementById('heroMicBtn');
  const dockBtn = document.getElementById('dockMicBtn');
  const heroContainer = document.querySelector('.hero-mic-container');
  const waveform = document.getElementById('waveform');
  const interimPill = document.getElementById('interimPill');
  const heroStopBtn = document.getElementById('heroStopBtn');
  const recBanner = document.getElementById('recBanner');
  const micLabel = document.getElementById('micLabel');
  const cfg = LANG_CONFIG[AppState.currentLang] || LANG_CONFIG.hi;

  heroBtn?.classList.toggle('listening', active);
  dockBtn?.classList.toggle('listening', active);
  heroContainer?.classList.toggle('listening', active);

  if (waveform) waveform.style.display = active ? 'flex' : 'none';
  if (interimPill) interimPill.style.display = active ? 'inline-flex' : 'none';
  if (heroStopBtn) heroStopBtn.style.display = active ? 'inline-flex' : 'none';
  if (recBanner) recBanner.style.display = active ? 'flex' : 'none';
  if (micLabel) micLabel.textContent = active ? cfg.micListening : cfg.micReady;

  if (active) {
    setVoiceBadge('listening', 'Listening...');
    startAudioVisualizer();
  } else {
    stopAudioVisualizer();
    if (!AppState.isSpeaking && !AppState.isProcessing) {
      setVoiceBadge('idle', 'Ready');
    }
  }
}

let audioVizCtx = null;
let audioVizStream = null;
let audioVizRaf = null;

async function startAudioVisualizer() {
  if (!navigator.mediaDevices?.getUserMedia) return;
  try {
    audioVizStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioVizCtx = new AudioCtx();
    const src = audioVizCtx.createMediaStreamSource(audioVizStream);
    const analyser = audioVizCtx.createAnalyser();
    analyser.fftSize = 32;
    src.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    const bars = document.querySelectorAll('#waveform .wave-bar');

    const tick = () => {
      if (!AppState.isListening) return;
      analyser.getByteFrequencyData(data);
      bars.forEach((bar, idx) => {
        const val = data[idx % data.length] || 20;
        const height = Math.max(8, Math.min(44, Math.round((val / 255) * 44)));
        bar.style.height = `${height}px`;
      });
      audioVizRaf = requestAnimationFrame(tick);
    };
    tick();
  } catch {
    // Gracefully keep CSS waveform animation if mic stream is unavailable
  }
}

function stopAudioVisualizer() {
  if (audioVizRaf) {
    cancelAnimationFrame(audioVizRaf);
    audioVizRaf = null;
  }
  if (audioVizStream) {
    audioVizStream.getTracks().forEach((t) => t.stop());
    audioVizStream = null;
  }
  if (audioVizCtx) {
    audioVizCtx.close().catch(() => {});
    audioVizCtx = null;
  }
  document.querySelectorAll('#waveform .wave-bar').forEach((b) => {
    b.style.height = '';
  });
}

function setVoiceBadge(state, text) {
  const badge = document.getElementById('voiceBadge');
  const badgeText = document.getElementById('voiceBadgeText');
  if (badge) {
    badge.classList.remove('idle', 'listening', 'speaking', 'thinking');
    badge.classList.add(state);
  }
  if (badgeText) badgeText.textContent = text;
}

// ── Text-to-Speech (TTS) ──

function initTTSVoices() {
  if (!('speechSynthesis' in window)) return;

  const populate = () => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;
    AppState.availableVoices = voices;

    const dropdown = document.getElementById('voiceDropdown');
    if (!dropdown) return;

    const currentVal = AppState.selectedVoiceURI || 'auto';
    dropdown.innerHTML = '<option value="auto">Auto (Best Indian Voice)</option>';

    voices.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})`;
      dropdown.appendChild(opt);
    });

    dropdown.value = Array.from(dropdown.options).some((o) => o.value === currentVal)
      ? currentVal
      : 'auto';
  };

  populate();
  window.speechSynthesis.onvoiceschanged = populate;
}

function pickBestVoice(langCode) {
  const voices = AppState.availableVoices;
  if (!voices.length) return null;

  if (AppState.selectedVoiceURI && AppState.selectedVoiceURI !== 'auto') {
    const exact = voices.find((v) => v.voiceURI === AppState.selectedVoiceURI);
    if (exact) return exact;
  }

  const targetLang = (LANG_CONFIG[langCode] || LANG_CONFIG.hi).speechCode;
  return (
    voices.find((v) => v.lang === targetLang) ||
    voices.find((v) => v.lang.startsWith(targetLang.split('-')[0])) ||
    voices.find((v) => v.lang.includes('IN')) ||
    voices[0]
  );
}

function speakText(text, langCode = AppState.currentLang) {
  if (!('speechSynthesis' in window) || !text) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const cfg = LANG_CONFIG[langCode] || LANG_CONFIG.hi;
  utterance.lang = cfg.speechCode;
  utterance.rate = AppState.speechRate;
  utterance.pitch = AppState.speechPitch;

  const bestVoice = pickBestVoice(langCode);
  if (bestVoice) utterance.voice = bestVoice;

  const stopAudioBtn = document.getElementById('stopAudioBtn');
  const heroBtn = document.getElementById('heroMicBtn');
  const heroContainer = document.querySelector('.hero-mic-container');

  utterance.onstart = () => {
    AppState.isSpeaking = true;
    setVoiceBadge('speaking', 'Speaking...');
    if (stopAudioBtn) stopAudioBtn.style.display = 'inline-flex';
    heroBtn?.classList.add('speaking');
    heroContainer?.classList.add('speaking');
  };

  const resetSpeakUI = () => {
    AppState.isSpeaking = false;
    if (stopAudioBtn) stopAudioBtn.style.display = 'none';
    heroBtn?.classList.remove('speaking');
    heroContainer?.classList.remove('speaking');
    if (!AppState.isListening && !AppState.isProcessing) {
      setVoiceBadge('idle', 'Ready');
    }
  };

  utterance.onend = resetSpeakUI;
  utterance.onerror = resetSpeakUI;

  window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  AppState.isSpeaking = false;
  const stopAudioBtn = document.getElementById('stopAudioBtn');
  if (stopAudioBtn) stopAudioBtn.style.display = 'none';
  document.getElementById('heroMicBtn')?.classList.remove('speaking');
  document.querySelector('.hero-mic-container')?.classList.remove('speaking');
  if (!AppState.isListening && !AppState.isProcessing) {
    setVoiceBadge('idle', 'Ready');
  }
}

// ═══════════════════════════════════════════════
// CHAT & GEMINI API INTEGRATION
// ═══════════════════════════════════════════════

async function sendMessage(rawText) {
  const text = (rawText || '').trim();
  if (!text || AppState.isProcessing) return;

  if (AppState.currentView !== 'chat') {
    switchView('chat');
  }

  AppState.lastUserPrompt = text;
  AppState.isProcessing = true;
  setVoiceBadge('thinking', 'Thinking...');

  appendMsg('user', text);
  showTypingIndicator();

  const followupBar = document.getElementById('followupBar');
  if (followupBar) followupBar.style.display = 'none';

  const historyPayload = AppState.messages
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content }));

  try {
    const headers = { 'Content-Type': 'application/json' };
    const customKey = sessionStorage.getItem('custom_gemini_key');
    if (customKey) headers['X-Gemini-Key'] = customKey;

    const res = await fetch(`${AppState.apiBaseUrl}/api/chat`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        message: text,
        language: AppState.currentLang,
        conversation_id: AppState.conversationId,
        history: historyPayload
      })
    });

    if (!res.ok) {
      throw new Error(`Server returned ${res.status}`);
    }

    const data = await res.json();
    removeTypingIndicator();

    if (data.conversation_id) {
      AppState.conversationId = data.conversation_id;
    }

    const modelChip = document.getElementById('chatModelChip');
    if (modelChip && data.model_used) {
      modelChip.textContent = data.model_used;
    }

    const speechText = data.clean_speech_text || data.response;
    appendMsg('assistant', data.response, speechText);
    renderFollowups(data.suggested_followups || []);
    saveConversationToHistory(text, data.response);

    if (AppState.autoVoice && speechText) {
      speakText(speechText, AppState.currentLang);
    }
  } catch (err) {
    removeTypingIndicator();
    console.error('Chat API error:', err);
    const errMsg = 'Maaf kijiye, server se connect nahi ho pa raha hai. Kripya check karein ki backend chal raha hai.';
    appendMsg('assistant', errMsg, errMsg);
    showToast('Network error: Backend se response nahi mila.', 'danger');
  } finally {
    AppState.isProcessing = false;
    if (!AppState.isListening && !AppState.isSpeaking) {
      setVoiceBadge('idle', 'Ready');
    }
  }
}

function appendMsg(role, content, speechText = '') {
  const area = document.getElementById('messagesArea');
  if (!area) return;

  AppState.messages.push({ role, content });
  updateChatBadge();

  const row = document.createElement('div');
  row.className = `msg-row ${role === 'user' ? 'user-row' : 'assistant-row'}`;

  const avatar = document.createElement('div');
  avatar.className = `msg-avatar ${role === 'user' ? 'user-avatar' : 'ai-avatar'}`;
  if (role === 'user') {
    avatar.textContent = '👤';
  } else {
    avatar.innerHTML = `
      <svg viewBox="0 0 36 36" fill="none" width="36" height="36">
        <rect width="36" height="36" rx="10" fill="url(#lg_msg)"/>
        <path d="M18 8c-2.2 0-4 1.8-4 4v7c0 2.2 1.8 4 4 4s4-1.8 4-4v-7c0-2.2-1.8-4-4-4z" fill="white"/>
        <path d="M12 17c0 3.3 2.7 6 6 6s6-2.7 6-6" stroke="white" stroke-width="2" stroke-linecap="round"/>
        <line x1="18" y1="23" x2="18" y2="27" stroke="white" stroke-width="2" stroke-linecap="round"/>
        <line x1="14" y1="27" x2="22" y2="27" stroke="white" stroke-width="2" stroke-linecap="round"/>
        <defs><linearGradient id="lg_msg" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse"><stop stop-color="#2563EB"/><stop offset="1" stop-color="#6366F1"/></linearGradient></defs>
      </svg>`;
  }

  const bubble = document.createElement('div');
  bubble.className = `msg-bubble ${role === 'user' ? 'user-bubble' : 'ai-bubble'}`;

  if (role === 'assistant') {
    const senderRow = document.createElement('div');
    senderRow.className = 'msg-sender-row';

    const sender = document.createElement('div');
    sender.className = 'msg-sender';
    sender.style.marginBottom = '0';
    sender.textContent = 'Voice Saathi';

    const badge = document.createElement('span');
    badge.className = 'msg-source-badge';
    badge.textContent = content.includes('.gov.in') ? '✓ Verified .gov.in' : '⚡ AI Assistant';

    senderRow.append(sender, badge);
    bubble.appendChild(senderRow);
  }

  const textDiv = document.createElement('div');
  textDiv.className = 'msg-text';
  textDiv.innerHTML = role === 'assistant' ? formatMarkdown(content) : escapeHtml(content).replace(/\n/g, '<br>');
  bubble.appendChild(textDiv);

  if (role === 'assistant') {
    const toolbar = document.createElement('div');
    toolbar.className = 'msg-toolbar';

    const speakBtn = document.createElement('button');
    speakBtn.className = 'msg-btn';
    speakBtn.textContent = '🔊 Sunein';
    speakBtn.addEventListener('click', () => speakText(speechText || textDiv.innerText));

    const copyBtn = document.createElement('button');
    copyBtn.className = 'msg-btn';
    copyBtn.textContent = '📋 Copy';
    copyBtn.addEventListener('click', () => copyText(content));

    const regenBtn = document.createElement('button');
    regenBtn.className = 'msg-btn';
    regenBtn.textContent = '🔄 Regenerate';
    regenBtn.addEventListener('click', () => {
      if (AppState.lastUserPrompt && !AppState.isProcessing) {
        sendMessage(AppState.lastUserPrompt);
      }
    });

    toolbar.append(speakBtn, copyBtn, regenBtn);
    bubble.appendChild(toolbar);
  }

  row.append(avatar, bubble);
  area.appendChild(row);
  area.scrollTo({ top: area.scrollHeight, behavior: 'smooth' });
}

function showTypingIndicator() {
  removeTypingIndicator();
  const area = document.getElementById('messagesArea');
  if (!area) return;

  const row = document.createElement('div');
  row.className = 'msg-row assistant-row';
  row.id = 'typingRow';

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar ai-avatar';
  avatar.textContent = '🤖';

  const bubble = document.createElement('div');
  bubble.className = 'typing-bubble';
  bubble.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';

  row.append(avatar, bubble);
  area.appendChild(row);
  AppState.typingEl = row;
  area.scrollTo({ top: area.scrollHeight, behavior: 'smooth' });
}

function removeTypingIndicator() {
  if (AppState.typingEl) {
    AppState.typingEl.remove();
    AppState.typingEl = null;
  }
  document.getElementById('typingRow')?.remove();
}

function renderFollowups(followups) {
  const bar = document.getElementById('followupBar');
  const chips = document.getElementById('followupChips');
  if (!bar || !chips) return;

  chips.innerHTML = '';
  if (!followups || !followups.length) {
    bar.style.display = 'none';
    return;
  }

  followups.forEach((q) => {
    const btn = document.createElement('button');
    btn.className = 'followup-chip';
    btn.textContent = q;
    btn.addEventListener('click', () => sendMessage(q));
    chips.appendChild(btn);
  });

  bar.style.display = 'flex';
}

function updateChatBadge() {
  const badge = document.getElementById('chatBadge');
  if (!badge) return;
  const count = AppState.messages.length;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
}

function startNewChat() {
  stopSpeaking();
  AppState.conversationId = null;
  AppState.messages = [];
  updateChatBadge();

  const area = document.getElementById('messagesArea');
  if (area) {
    area.innerHTML = `
      <div class="msg-row assistant-row" id="welcomeMsgRow">
        <div class="msg-avatar ai-avatar">
          <svg viewBox="0 0 36 36" fill="none" width="36" height="36">
            <rect width="36" height="36" rx="10" fill="url(#lg_new)"/>
            <path d="M18 8c-2.2 0-4 1.8-4 4v7c0 2.2 1.8 4 4 4s4-1.8 4-4v-7c0-2.2-1.8-4-4-4z" fill="white"/>
            <path d="M12 17c0 3.3 2.7 6 6 6s6-2.7 6-6" stroke="white" stroke-width="2" stroke-linecap="round"/>
            <line x1="18" y1="23" x2="18" y2="27" stroke="white" stroke-width="2" stroke-linecap="round"/>
            <line x1="14" y1="27" x2="22" y2="27" stroke="white" stroke-width="2" stroke-linecap="round"/>
            <defs><linearGradient id="lg_new" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse"><stop stop-color="#2563EB"/><stop offset="1" stop-color="#6366F1"/></linearGradient></defs>
          </svg>
        </div>
        <div class="msg-bubble ai-bubble">
          <div class="msg-sender">Voice Saathi</div>
          <div class="msg-text" id="welcomeMsgText">
            Namaste! 🙏 Main <strong>Voice Saathi</strong> hoon — aapka AI assistant.<br><br>
            Naya chat shuru ho gaya hai. Aap apna sawal bol kar ya likh kar pooch sakte hain.
          </div>
          <div class="msg-toolbar">
            <button class="msg-btn" onclick="speakText(document.getElementById('welcomeMsgText').innerText)">🔊 Sunein</button>
            <button class="msg-btn" onclick="copyText(document.getElementById('welcomeMsgText').innerText)">📋 Copy</button>
          </div>
        </div>
      </div>`;
  }

  const followupBar = document.getElementById('followupBar');
  if (followupBar) followupBar.style.display = 'none';
}

async function clearCurrentChat() {
  if (AppState.conversationId) {
    try {
      await fetch(`${AppState.apiBaseUrl}/api/chat/clear`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversation_id: AppState.conversationId })
      });
    } catch (e) {
      console.warn('Clear chat API error:', e);
    }
  }
  startNewChat();
  showToast('Conversation cleared', 'success');
}

// ═══════════════════════════════════════════════
// SUGGESTIONS & HEALTH CHECK
// ═══════════════════════════════════════════════

async function loadSuggestions() {
  const grid = document.getElementById('serviceCardsGrid');
  if (!grid) return;

  try {
    const res = await fetch(`${AppState.apiBaseUrl}/api/chat/suggestions`);
    if (!res.ok) throw new Error('Failed to load suggestions');
    const items = await res.json();

    grid.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.innerHTML = `
        <div class="sc-top">
          <span class="sc-icon">${item.icon || '✨'}</span>
          <span class="sc-category">${escapeHtml(item.category_label || item.title)}</span>
        </div>
        <div class="sc-prompt">${escapeHtml(item.prompt)}</div>
        <div class="sc-cta">Poochhein →</div>
      `;
      card.addEventListener('click', () => {
        switchView('chat');
        sendMessage(item.prompt);
      });
      grid.appendChild(card);
    });
  } catch (err) {
    console.warn('Suggestions error:', err);
    grid.innerHTML = '<p style="color:var(--text-3);font-size:.9rem">Services load nahi ho sakin.</p>';
  }
}

async function checkHealth() {
  const healthDot = document.getElementById('healthDot');
  const healthLabel = document.getElementById('healthLabel');
  const statusDot = document.getElementById('backendStatusDot');
  const statusText = document.getElementById('backendStatusText');
  const modelChip = document.getElementById('chatModelChip');

  try {
    const res = await fetch(`${AppState.apiBaseUrl}/api/health`);
    if (!res.ok) throw new Error('Health check failed');
    const data = await res.json();

    const isUp = data.status === 'UP';
    healthDot?.classList.remove('up', 'down');
    healthDot?.classList.add(isUp ? 'up' : 'down');
    if (healthLabel) healthLabel.textContent = isUp ? `Connected • ${data.model}` : 'Offline';

    statusDot?.classList.remove('up', 'down');
    statusDot?.classList.add(isUp ? 'up' : 'down');
    if (statusText) {
      statusText.textContent = isUp
        ? `Connected (${data.model}, ${data.gemini_configured ? 'Gemini Ready' : 'Fallback Mode'})`
        : 'Disconnected';
    }
    if (modelChip && data.model) {
      modelChip.textContent = data.model;
    }
  } catch (err) {
    healthDot?.classList.remove('up');
    healthDot?.classList.add('down');
    if (healthLabel) healthLabel.textContent = 'Backend Offline';

    statusDot?.classList.remove('up');
    statusDot?.classList.add('down');
    if (statusText) statusText.textContent = 'Offline (Port 8000 unreachable)';
  }
}

// ═══════════════════════════════════════════════
// LOCAL CONVERSATION HISTORY
// ═══════════════════════════════════════════════

function saveConversationToHistory(question, answer) {
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
    list.unshift({
      id: AppState.conversationId || Date.now().toString(),
      question,
      answer,
      lang: AppState.currentLang,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(list.slice(0, 30)));
    loadRecentList();
  } catch (e) {
    console.warn('History save failed:', e);
  }
}

function loadRecentList() {
  let list = [];
  try {
    list = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
  } catch (e) {
    list = [];
  }

  const recentList = document.getElementById('recentList');
  if (recentList) {
    if (!list.length) {
      recentList.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">💬</span>
          <p>Koi purani baatcheet nahi hai.<br>Mic ya text se pehla sawal poochein!</p>
        </div>`;
    } else {
      recentList.innerHTML = '';
      list.slice(0, 5).forEach((item) => {
        const div = document.createElement('div');
        div.className = 'recent-item';
        div.innerHTML = `
          <span class="recent-title">${escapeHtml(item.question)}</span>
          <span class="recent-time">${formatTime(item.timestamp)}</span>
        `;
        div.addEventListener('click', () => {
          switchView('chat');
          sendMessage(item.question);
        });
        recentList.appendChild(div);
      });
    }
  }

  const historyFullList = document.getElementById('historyFullList');
  if (historyFullList) {
    if (!list.length) {
      historyFullList.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">📜</span>
          <p>Koi purani baatcheet nahi hai.</p>
        </div>`;
    } else {
      historyFullList.innerHTML = '';
      list.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'history-item';
        const snippet = item.answer.replace(/[*#_`]/g, '').slice(0, 180);
        card.innerHTML = `
          <div class="history-q">Q: ${escapeHtml(item.question)}</div>
          <div class="history-a">${escapeHtml(snippet)}${item.answer.length > 180 ? '...' : ''}</div>
          <div class="history-meta">${(LANG_CONFIG[item.lang]?.name || item.lang)} • ${formatTime(item.timestamp)}</div>
        `;
        card.addEventListener('click', () => {
          switchView('chat');
          sendMessage(item.question);
        });
        historyFullList.appendChild(card);
      });
    }
  }
}

// ═══════════════════════════════════════════════
// UI EVENT LISTENERS
// ═══════════════════════════════════════════════

function initUIListeners() {
  // Mic buttons
  document.getElementById('heroMicBtn')?.addEventListener('click', startListening);
  document.getElementById('dockMicBtn')?.addEventListener('click', startListening);
  document.getElementById('heroStopBtn')?.addEventListener('click', stopListening);

  // Home search form
  document.getElementById('homeSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('homeSearchInput');
    const val = input?.value.trim();
    if (!val) return;
    input.value = '';
    switchView('chat');
    sendMessage(val);
  });

  // Chat form & textarea Enter-to-send
  const chatTextarea = document.getElementById('chatTextarea');
  document.getElementById('chatForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatTextarea?.value.trim();
    if (!val) return;
    chatTextarea.value = '';
    chatTextarea.style.height = 'auto';
    sendMessage(val);
  });

  chatTextarea?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      document.getElementById('chatForm')?.dispatchEvent(new Event('submit', { cancelable: true }));
    }
  });

  chatTextarea?.addEventListener('input', () => {
    chatTextarea.style.height = 'auto';
    chatTextarea.style.height = `${Math.min(chatTextarea.scrollHeight, 130)}px`;
  });

  // Language selectors
  document.getElementById('globalLangSelect')?.addEventListener('change', (e) => {
    setLanguage(e.target.value);
  });

  document.querySelectorAll('.lang-pill').forEach((pill) => {
    pill.addEventListener('click', () => setLanguage(pill.getAttribute('data-lang')));
  });

  document.querySelectorAll('.select-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  // Quick demo chips on Home
  document.querySelectorAll('.quick-demo-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt');
      if (!prompt) return;
      switchView('chat');
      sendMessage(prompt);
    });
  });

  // Export chat transcript
  document.getElementById('exportChatBtn')?.addEventListener('click', exportChatTranscript);

  // Chat header actions
  document.getElementById('newChatBtn')?.addEventListener('click', startNewChat);
  document.getElementById('newChatHome')?.addEventListener('click', () => {
    startNewChat();
    switchView('chat');
  });
  document.getElementById('clearChatBtn')?.addEventListener('click', clearCurrentChat);
  document.getElementById('stopAudioBtn')?.addEventListener('click', stopSpeaking);

  document.getElementById('chatVoiceChip')?.addEventListener('click', () => {
    AppState.autoVoice = !AppState.autoVoice;
    saveSettings();
    applySettingsToUI();
    showToast(AppState.autoVoice ? 'Auto-Voice ON' : 'Auto-Voice OFF', 'success');
  });

  // Settings controls
  document.getElementById('rateSlider')?.addEventListener('input', (e) => {
    AppState.speechRate = parseFloat(e.target.value);
    const rateVal = document.getElementById('rateVal');
    if (rateVal) rateVal.textContent = `${AppState.speechRate.toFixed(1)}×`;
    saveSettings();
  });

  document.getElementById('pitchSlider')?.addEventListener('input', (e) => {
    AppState.speechPitch = parseFloat(e.target.value);
    const pitchVal = document.getElementById('pitchVal');
    if (pitchVal) pitchVal.textContent = AppState.speechPitch.toFixed(1);
    saveSettings();
  });

  document.getElementById('autoVoiceToggle')?.addEventListener('change', (e) => {
    AppState.autoVoice = e.target.checked;
    saveSettings();
    applySettingsToUI();
  });

  document.getElementById('voiceDropdown')?.addEventListener('change', (e) => {
    AppState.selectedVoiceURI = e.target.value;
    saveSettings();
  });

  document.getElementById('recheckBtn')?.addEventListener('click', () => {
    checkHealth();
    showToast('Checking backend connection...', 'success');
  });

  document.getElementById('saveKeyBtn')?.addEventListener('click', () => {
    const val = document.getElementById('customKey')?.value.trim();
    if (!val) {
      sessionStorage.removeItem('custom_gemini_key');
      showToast('Custom API key cleared', 'warning');
      return;
    }
    sessionStorage.setItem('custom_gemini_key', val);
    showToast('Custom API key saved for this session', 'success');
  });

  // History clear all
  document.getElementById('clearAllHistoryBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    loadRecentList();
    showToast('All local chat history cleared', 'success');
  });

  // Mic permission modal close
  document.getElementById('closeMicModal')?.addEventListener('click', () => {
    const modal = document.getElementById('micModal');
    if (modal) modal.style.display = 'none';
  });

  initSmartTools();
}

// ═══════════════════════════════════════════════
// SMART TOOLS (SCHEME FINDER, DOC SIMPLIFIER, HELPLINES)
// ═══════════════════════════════════════════════

const SCHEMES_CATALOG = [
  {
    name: 'National Scholarship Portal (NSP)',
    roles: ['student'],
    incomes: ['low', 'mid'],
    benefit: 'Pre-Matric, Post-Matric & Merit-cum-Means scholarships directly via DBT.',
    portal: 'https://scholarships.gov.in',
    prompt: 'National Scholarship Portal (NSP) ke liye apply karne ki eligibility aur documents batayein.'
  },
  {
    name: 'PM-YASASVI Scholarship Scheme',
    roles: ['student'],
    incomes: ['low'],
    benefit: 'Financial assistance up to ₹1.25 Lakh/year for OBC, EBC & DNT students.',
    portal: 'https://yet.nta.ac.in',
    prompt: 'PM YASASVI scholarship scheme ki details aur eligibility batayein.'
  },
  {
    name: 'PM-KISAN Samman Nidhi',
    roles: ['farmer'],
    incomes: ['low', 'mid', 'high'],
    benefit: '₹6,000 per year in 3 equal installments directly to farmer bank accounts.',
    portal: 'https://pmkisan.gov.in',
    prompt: 'PM Kisan Samman Nidhi Yojana ke liye registration aur e-KYC kaise karein?'
  },
  {
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    roles: ['farmer'],
    incomes: ['low', 'mid', 'high'],
    benefit: 'Low-premium crop insurance against drought, flood, and unseasonal rain.',
    portal: 'https://pmfby.gov.in',
    prompt: 'PM Fasal Bima Yojana mein fasal bima kaise karwayein?'
  },
  {
    name: 'PM Mudra Yojana (Shishu/Kishore/Tarun)',
    roles: ['business', 'women'],
    incomes: ['low', 'mid', 'high'],
    benefit: 'Collateral-free business loans up to ₹10 Lakh for small shops & micro-enterprises.',
    portal: 'https://www.mudra.org.in',
    prompt: 'PM Mudra Loan kaise milta hai aur kya documents chahiye?'
  },
  {
    name: 'PM SVANidhi Micro-Credit Scheme',
    roles: ['business'],
    incomes: ['low'],
    benefit: 'Working capital loan starting at ₹10,000 up to ₹50,000 for street vendors.',
    portal: 'https://pmsvanidhi.mohua.gov.in',
    prompt: 'PM SVANidhi yojana ke tahat dukandar loan kaise lein?'
  },
  {
    name: 'Ayushman Bharat (PM-JAY)',
    roles: ['senior', 'farmer', 'low', 'women', 'student'],
    incomes: ['low'],
    benefit: '₹5 Lakh per family per year free secondary & tertiary hospital treatment.',
    portal: 'https://beneficiary.nha.gov.in',
    prompt: 'Ayushman Bharat Golden Card kaise banwayein?'
  },
  {
    name: 'Atal Pension Yojana (APY)',
    roles: ['senior', 'business', 'farmer', 'women'],
    incomes: ['low', 'mid'],
    benefit: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60.',
    portal: 'https://www.npscra.nsdl.co.in',
    prompt: 'Atal Pension Yojana ke fayde aur registration process batayein.'
  },
  {
    name: 'National Career Service (NCS) & PMKVY',
    roles: ['jobseeker', 'student'],
    incomes: ['low', 'mid', 'high'],
    benefit: 'Free skill certification, verified govt/private job listings & placement help.',
    portal: 'https://www.ncs.gov.in',
    prompt: 'National Career Service (NCS) portal par job aur skill training kaise paayein?'
  },
  {
    name: 'Lakhpati Didi / Stand-Up India',
    roles: ['women', 'business'],
    incomes: ['low', 'mid'],
    benefit: 'SHG interest-free support & ₹10 Lakh–₹1 Crore enterprise loans for women.',
    portal: 'https://www.standupmitra.in',
    prompt: 'Mahilaon ke liye Lakhpati Didi aur Stand-Up India loan yojana ke baare mein batayein.'
  }
];

const SAMPLE_NOTICES = {
  nsp: 'All fresh and renewal applicants for Academic Year 2025-26 on National Scholarship Portal (NSP) are hereby informed that One Time Registration (OTR) using Aadhaar FaceAuth is mandatory before submission. Bank accounts must be NPCI Aadhaar-seeded to avoid DBT failure.',
  kyc: 'Dear Beneficiary, your 18th installment under PM-KISAN Samman Nidhi is kept on hold due to pending e-KYC and Land Seeding verification. Please complete biometric e-KYC at your nearest CSC center or via PM-KISAN OTP portal immediately.',
  ayushman: 'Eligible families listed in SECC-2011 or holding Ration Cards under Antyodaya Anna Yojana can avail cashless hospitalization up to INR 5,00,000 per annum at empaneled public and private hospitals across India upon Aadhaar e-KYC verification.'
};

function initSmartTools() {
  const schemeForm = document.getElementById('schemeFinderForm');
  if (schemeForm) {
    renderSchemeResults('student', 'low', 'All India');
    schemeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const role = document.getElementById('sfRole')?.value || 'student';
      const income = document.getElementById('sfIncome')?.value || 'low';
      const state = document.getElementById('sfState')?.value || 'All India';
      renderSchemeResults(role, income, state);
    });
  }

  document.getElementById('sfAskAiBtn')?.addEventListener('click', () => {
    const role = document.getElementById('sfRole')?.selectedOptions[0]?.text || 'Citizen';
    const income = document.getElementById('sfIncome')?.selectedOptions[0]?.text || '';
    const state = document.getElementById('sfState')?.value || 'All India';
    const prompt = `Main ${state} se hoon, mera role "${role}" aur family income "${income}" hai. Mere liye sabse best government schemes aur unke apply karne ka step-by-step tarika batayein.`;
    switchView('chat');
    sendMessage(prompt);
  });

  // Doc Simplifier
  document.querySelectorAll('.sample-notice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sample');
      const textarea = document.getElementById('simplifierInput');
      if (textarea && SAMPLE_NOTICES[key]) {
        textarea.value = SAMPLE_NOTICES[key];
      }
    });
  });

  let lastSimplifiedSpeech = '';
  document.getElementById('simplifyBtn')?.addEventListener('click', async () => {
    const input = document.getElementById('simplifierInput')?.value.trim();
    if (!input) {
      showToast('Kripya pehle koi notice ya text paste karein.', 'warning');
      return;
    }

    const outCard = document.getElementById('simplifierOutputCard');
    const outText = document.getElementById('simplifierOutputText');
    const speakBtn = document.getElementById('simplifySpeakBtn');
    const btn = document.getElementById('simplifyBtn');

    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Simplifying...';
    }

    try {
      const langName = (LANG_CONFIG[AppState.currentLang] || LANG_CONFIG.hi).name;
      const res = await fetch(`${AppState.apiBaseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Simplify this official notice/text into very easy, clear ${langName} bullet points so a common citizen can understand what action to take:\n\n"${input}"`,
          language: AppState.currentLang,
          history: []
        })
      });
      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      if (outText) outText.innerHTML = formatMarkdown(data.response);
      if (outCard) outCard.style.display = 'block';
      lastSimplifiedSpeech = data.clean_speech_text || data.response;
      if (speakBtn) speakBtn.style.display = 'inline-flex';
      if (AppState.autoVoice) speakText(lastSimplifiedSpeech, AppState.currentLang);
    } catch {
      showToast('Notice simplify karne mein error aaya.', 'danger');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = '✨ Simplify & Explain in Selected Language';
      }
    }
  });

  document.getElementById('simplifySpeakBtn')?.addEventListener('click', () => {
    if (lastSimplifiedSpeech) speakText(lastSimplifiedSpeech, AppState.currentLang);
  });

  // Helplines Ask AI buttons
  document.querySelectorAll('.hl-ask-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prompt = btn.getAttribute('data-prompt');
      if (!prompt) return;
      switchView('chat');
      sendMessage(prompt);
    });
  });
}

function renderSchemeResults(role, income, state) {
  const grid = document.getElementById('schemeResultsGrid');
  if (!grid) return;

  const matched = SCHEMES_CATALOG.filter(
    (s) => s.roles.includes(role) && s.incomes.includes(income)
  );
  const list = matched.length ? matched : SCHEMES_CATALOG.slice(0, 3);

  grid.innerHTML = '';
  list.forEach((scheme) => {
    const card = document.createElement('div');
    card.className = 'scheme-result-card';
    card.innerHTML = `
      <span class="sr-badge">✓ Eligible (${escapeHtml(state)})</span>
      <h4>${escapeHtml(scheme.name)}</h4>
      <p>${escapeHtml(scheme.benefit)}</p>
      <div class="sr-footer">
        <a class="sr-link" href="${scheme.portal}" target="_blank" rel="noopener noreferrer">Official Portal ↗</a>
        <button type="button" class="lc-btn sr-ask-btn">Ask AI →</button>
      </div>
    `;
    card.querySelector('.sr-ask-btn')?.addEventListener('click', () => {
      switchView('chat');
      sendMessage(scheme.prompt);
    });
    grid.appendChild(card);
  });
}

// ═══════════════════════════════════════════════
// HELPERS (MARKDOWN, CLIPBOARD, TOASTS)
// ═══════════════════════════════════════════════

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMarkdown(text) {
  let html = escapeHtml(text);

  // Links: [label](https://...)
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  // Headings: ### Title
  html = html.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^##\s+(.+)$/gm, '<h3>$1</h3>');
  // Bold: **text**
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Bullet lists
  html = html.replace(/^\s*[-*]\s+(.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`);
  // Line breaks
  html = html.replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');

  return html;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!', 'success');
  } catch (e) {
    showToast('Copy failed', 'danger');
  }
}

function exportChatTranscript() {
  if (!AppState.messages.length) {
    showToast('Export karne ke liye pehle chat shuru karein.', 'warning');
    return;
  }
  const lines = [
    'Voice Saathi - AI Conversation Transcript',
    `Date: ${new Date().toLocaleString()}`,
    `Language: ${(LANG_CONFIG[AppState.currentLang]?.name || AppState.currentLang)}`,
    '----------------------------------------\n'
  ];
  AppState.messages.forEach((m) => {
    const label = m.role === 'user' ? 'User' : 'Voice Saathi';
    lines.push(`[${label}]\n${m.content}\n`);
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `voice-saathi-chat-${Date.now()}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Chat transcript exported!', 'success');
}

function showToast(message, type = 'success') {
  const wrap = document.getElementById('toastWrap');
  if (!wrap) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  wrap.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

function formatTime(isoStr) {
  try {
    const d = new Date(isoStr);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}
