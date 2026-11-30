"""
Voice Saathi - Verified Indian Domain Knowledge Base & Guidance Engine
========================================================================
Authentic, accurate information for:
- Scholarships & Students (NSP, PM YASASVI, State Portals, Documents)
- Farmers / Kisans (PM-KISAN ₹6000, PMFBY, KCC, e-KYC)
- Elderly Citizens (Ayushman Bharat ₹5 Lakh, APY, Jeevan Pramaan)
- Small Shopkeepers & Vendors (PM SVANidhi, Mudra Loans, Udyam)
- Job Seekers (NCS, Interview Prep, Resume Tips)
"""

SUPPORTED_LANGUAGES = [
    {
        "code": "hi",
        "name": "Hindi",
        "native_name": "हिन्दी",
        "speech_code": "hi-IN",
        "welcome_greeting": "नमस्ते! वॉइस साथी में आपका स्वागत है। आज मैं आपकी क्या मदद कर सकता हूँ?"
    },
    {
        "code": "hinglish",
        "name": "Hinglish",
        "native_name": "Hinglish",
        "speech_code": "hi-IN",
        "welcome_greeting": "Namaste! Welcome to Voice Saathi. Aapko kis cheez mein help chahiye?"
    },
    {
        "code": "en",
        "name": "English",
        "native_name": "English",
        "speech_code": "en-IN",
        "welcome_greeting": "Namaste! Welcome to Voice Saathi. How can I assist you today?"
    },
    {
        "code": "bho",
        "name": "Bhojpuri",
        "native_name": "भोजपुरी",
        "speech_code": "hi-IN",
        "welcome_greeting": "प्रणाम! वॉइस साथी में रउआ सब के स्वागत बा। आज हम रउआ के का मदद करीं?"
    },
    {
        "code": "bn",
        "name": "Bengali",
        "native_name": "বাংলা",
        "speech_code": "bn-IN",
        "welcome_greeting": "নমস্কার! ভয়েস সাথীতে আপনাকে স্বাগত। আজ আমি কীভাবে সাহায্য করতে পারি?"
    },
    {
        "code": "mr",
        "name": "Marathi",
        "native_name": "मराठी",
        "speech_code": "mr-IN",
        "welcome_greeting": "नमस्कार! व्हॉइस साथीमध्ये आपले स्वागत आहे. आज मी तुम्हाला कशी मदत करू?"
    },
    {
        "code": "ta",
        "name": "Tamil",
        "native_name": "தமிழ்",
        "speech_code": "ta-IN",
        "welcome_greeting": "வணக்கம்! வாய்ஸ் சாத்திக்கு வரவேற்கிறோம். இன்று நான் உங்களுக்கு எப்படி உதவலாம்?"
    },
    {
        "code": "te",
        "name": "Telugu",
        "native_name": "తెలుగు",
        "speech_code": "te-IN",
        "welcome_greeting": "నమస్కారం! వాయిస్ సాథీకి స్వాగతం. ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?"
    },
    {
        "code": "gu",
        "name": "Gujarati",
        "native_name": "ગુજરાતી",
        "speech_code": "gu-IN",
        "welcome_greeting": "નમસ્તે! વોઈસ સાથીમાં આપનું સ્વાગત છે. આજે હું તમને કેવી રીતે મદદ કરી શકું?"
    },
    {
        "code": "kn",
        "name": "Kannada",
        "native_name": "ಕನ್ನಡ",
        "speech_code": "kn-IN",
        "welcome_greeting": "ನಮಸ್ಕಾರ! ವಾಯ್ಸ್ ಸಾಥಿಗೆ ಸ್ವಾಗತ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?"
    },
    {
        "code": "ml",
        "name": "Malayalam",
        "native_name": "മലയാളം",
        "speech_code": "ml-IN",
        "welcome_greeting": "നമസ്കാരം! വോയിസ് സാത്തിയിലേക്ക് സ്വാഗതം. ഇന്ന് ഞാൻ എങ്ങനെ സഹായിക്കണം?"
    },
    {
        "code": "pa",
        "name": "Punjabi",
        "native_name": "ਪੰਜਾਬੀ",
        "speech_code": "pa-IN",
        "welcome_greeting": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਵਾਇਸ ਸਾਥੀ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?"
    },
    {
        "code": "or",
        "name": "Odia",
        "native_name": "ଓଡ଼ିଆ",
        "speech_code": "or-IN",
        "welcome_greeting": "ନମସ୍କାର! ଭଏସ୍ ସାଥୀକୁ ସ୍ୱାଗତ। ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?"
    },
    {
        "code": "ur",
        "name": "Urdu",
        "native_name": "اردو",
        "speech_code": "ur-IN",
        "welcome_greeting": "آداب! وائس ساتھی میں خوش آمدید۔ آج میں آپ کی کیا مدد کر سکتا ہوں؟"
    }
]

SUGGESTIONS = [
    {
        "title": "Scholarship Guidance",
        "prompt": "Mujhe scholarship ke liye apply karna hai. Kaise karun?",
        "category": "education",
        "category_label": "छात्र एवं स्कॉलरशिप",
        "icon": "🎓"
    },
    {
        "title": "PM-Kisan Yojana",
        "prompt": "PM Kisan Samman Nidhi Yojana ki kist kaise check karein?",
        "category": "agriculture",
        "category_label": "किसान कल्याण",
        "icon": "🌾"
    },
    {
        "title": "Job Interview Prep",
        "prompt": "Job interview ke liye introduce yourself kaise bolein?",
        "category": "career",
        "category_label": "रोज़गार एवं इंटरव्यू",
        "icon": "💼"
    },
    {
        "title": "Ayushman Bharat Card",
        "prompt": "Ayushman Bharat Golden Card kaise banwayein aur 5 lakh ka ilaj kaise milega?",
        "category": "health",
        "category_label": "स्वास्थ्य एवं पेंशन",
        "icon": "🏥"
    },
    {
        "title": "Dukandar Mudra Loan",
        "prompt": "Dukan ya business shuru karne ke liye Mudra ya PM SVANidhi loan kaise milega?",
        "category": "business",
        "category_label": "दुकानदार एवं व्यापार",
        "icon": "🏪"
    },
    {
        "title": "Study Topic Explainer",
        "prompt": "Photosynthesis aur Solar Energy ko aasan bhasha mein samjhao.",
        "category": "education",
        "category_label": "पढ़ाई एवं ज्ञान",
        "icon": "📖"
    }
]

VERIFIED_KNOWLEDGE = {
    "scholarship": {
        "keywords": ["scholarship", "chhatravritti", "nsp", "padhai", "college fee", "matric", "post matric", "yasasvi"],
        "hi": """### 🎓 स्कॉलरशिप (छात्रवृत्ति) आवेदन प्रक्रिया - पूरी जानकारी

स्कॉलरशिप पाने के लिए भारत सरकार और राज्य सरकारों के कई मुख्य पोर्टल हैं:

1. **मुख्य सरकारी पोर्टल:**
   - **राष्ट्रीय छात्रवृत्ति पोर्टल (NSP):** [scholarships.gov.in](https://scholarships.gov.in)
   - यह पोर्टल केंद्र सरकार (Pre-Matric, Post-Matric, Merit-cum-Means) और UGC योजनाओं के लिए है।

2. **ज़रूरी दस्तावेज़ (Documents Required):**
   - आधार कार्ड (मोबाइल नंबर से लिंक होना ज़रूरी)
   - पिछली कक्षा की मार्कशीट
   - आय प्रमाण पत्र (Income Certificate - तहसीलदार/SDM द्वारा जारी)
   - जाति प्रमाण पत्र (Caste Certificate - SC/ST/OBC के लिए)
   - बैंक पासबुक (छात्र के नाम का बैंक खाता और आधार सीडेड)
   - निवास प्रमाण पत्र (Domicile/Residence Certificate)
   - वर्तमान कॉलेज या स्कूल का बोनाफाइड सर्टिफिकेट और फीस रसीद

3. **आवेदन के चरण (Step-by-Step):**
   - **चरण 1:** [scholarships.gov.in](https://scholarships.gov.in) पर जाकर 'New Registration' करें और OTR (One Time Registration) बनाएं।
   - **चरण 2:** अपने शैक्षणिक विवरण और बैंक डिटेल्स भरें।
   - **चरण 3:** अपने ज़रूरी दस्तावेज़ अपलोड करें।
   - **चरण 4:** फॉर्म सबमिट करके प्रिंटआउट अपने कॉलेज/स्कूल में जमा करें।

💡 **अगला सवाल:** आप कौन सी कक्षा या कोर्स कर रहे हैं, ताकि मैं आपको आपके कोर्स के अनुसार सटीक स्कॉलरशिप का नाम बता सकूँ?""",
        "hinglish": """### 🎓 Scholarship Application Guide - Step-by-Step

Scholarship lene ke liye government ke official portals par apply karna hota hai:

1. **Official Portal:**
   - **National Scholarship Portal (NSP):** [scholarships.gov.in](https://scholarships.gov.in)
   - State Portals (Jaise UP Scholarship, Bihar Post-Matric, MahaDBT, Rajasthan NSP).

2. **Zaroori Documents (Required):**
   - Aadhaar Card (Mobile number se linked)
   - Last passed examination ki Marksheet
   - Family Income Certificate (Tehsildar/Revenue authority dwara certified)
   - Caste Certificate (Agar SC/ST/OBC category se hain)
   - Active Bank Account Passbook (Aadhaar Seeded / NPCI linked)
   - Bonafide Certificate aur Fee Receipt (School/College se)

3. **Application Steps:**
   - **Step 1:** [scholarships.gov.in](https://scholarships.gov.in) par One Time Registration (OTR) karein.
   - **Step 2:** Apni academic qualifications aur bank details verify karein.
   - **Step 3:** Documents scan karke upload karein.
   - **Step 4:** Final submit karein aur form ka print apne institute mein verify karwayein.

💡 **Bataiye:** Aap abhi kaun sa course (10th/12th/Graduation/Engineering) kar rahe hain?""",
        "en": """### 🎓 Comprehensive Indian Scholarship Guide

To apply for government scholarships in India, follow these verified guidelines:

1. **Official National Portal:**
   - **National Scholarship Portal (NSP):** [scholarships.gov.in](https://scholarships.gov.in)
   - Central Schemes for Pre-Matric, Post-Matric, Top Class Education & Merit-cum-Means.

2. **Mandatory Documents Checklist:**
   - Aadhaar Card (Linked with mobile number for OTP)
   - Previous year academic marksheet
   - Valid Income Certificate issued by competent revenue authority
   - Category / Caste Certificate (SC/ST/OBC/EWS if applicable)
   - Bank Account Passbook (Aadhaar seeded with NPCI mapping)
   - Current Institute Bonafide Certificate & Fee Receipt

3. **Application Workflow:**
   - Register for One Time Registration (OTR) on NSP.
   - Fill educational details and select eligible scholarship schemes.
   - Upload clear scanned copies of required certificates.
   - Submit the application and verify through your educational institute.

💡 **Next Step:** Which course or degree are you currently pursuing?""",
        "bho": """### 🎓 स्कॉलरशिप खातिर आवेदन कईसे करीं - पूरा जानकारी

छात्रवृत्ति पावे खातिर भारत सरकार के मुख्य पोर्टल बा:

1. **सरकारी वेबसाइट:**
   - **National Scholarship Portal (NSP):** [scholarships.gov.in](https://scholarships.gov.in)

2. **ज़रूरी कागजात:**
   - आधार कार्ड (मोबाइल नंबर जुड़ल होखे के चाहीं)
   - पिछिला परीक्षा के अंकपत्र (Marksheet)
   - आय प्रमाण पत्र (Income Certificate)
   - जाति प्रमाण पत्र (अगर आरक्षित श्रेणी से बानी)
   - बैंक खाता पासबुक (आधार से लिंक)
   - स्कूल या कॉलेज के बोनाफाइड रसीद

3. **कदम दर कदम तरीका:**
   - पहिले [scholarships.gov.in](https://scholarships.gov.in) पर जाईं आ One Time Registration (OTR) करीं।
   - आपन पढ़ाई के पूरा जानकारी भरीं।
   - कागजात अपलोड क के फॉर्म जमा करीं आ कॉलेज में रसीद दे दीं।

💡 **रउआ बतार्ईं:** रउआ कौन कक्षा भा कोर्स में पढ़ाई कर रहल बानी?"""
    },

    "pmkisan": {
        "keywords": ["pm kisan", "kisan", "farmer", "kheti", "fasal", "kist", "samman nidhi", "ekyc"],
        "hi": """### 🌾 प्रधानमंत्री किसान सम्मान निधि योजना (PM-KISAN) - पूरी जानकारी

1. **योजना का लाभ:**
   - पात्र किसान परिवारों को प्रति वर्ष **₹6,000** की आर्थिक सहायता मिलती है।
   - यह राशि ₹2,000 की तीन बराबर किस्तों में सीधे किसान के बैंक खाते में (DBT) ट्रांसफर होती है।

2. **आधिकारिक वेबसाइट:**
   - [pmkisan.gov.in](https://pmkisan.gov.in)

3. **किस्त स्टेटस (Status) कैसे चेक करें:**
   - वेबसाइट पर **'Know Your Status'** विकल्प पर क्लिक करें।
   - अपना रजिस्ट्रेशन नंबर या आधार नंबर दर्ज करें।
   - मोबाइल पर आया OTP डालें और अपनी किस्तों का विवरण देखें।

4. **ज़रूरी शर्तें (Mandatory Compliance):**
   - **e-KYC पूर्ण होना आवश्यक है:** इसे आप OTP या CSC केंद्र पर बायोमेट्रिक से करा सकते हैं।
   - **भूमि का सत्यापन (Land Seeding):** खतौनी/भूलेख रिकॉर्ड पोर्टल पर यस (Yes) होना चाहिए।
   - **आधार बैंक सीडिंग:** बैंक खाता NPCI से लिंक होना चाहिए।

💡 **सलाह:** यदि आपकी किस्त रुकी हुई है, तो नजदीकी कृषि विभाग या जन सेवा केंद्र (CSC) से संपर्क करें।""",
        "hinglish": """### 🌾 PM-Kisan Samman Nidhi Yojana - Complete Guide

1. **Scheme Benefits:**
   - Eligible kisan bhaiyon ko saal mein **₹6,000** ki direct financial assistance milti hai.
   - Yeh paisa ₹2,000 ki 3 installments mein seedhe bank account (DBT) mein aata hai.

2. **Official Website:**
   - [pmkisan.gov.in](https://pmkisan.gov.in)

3. **Apni Kist Ka Status Kaise Check Karein:**
   - [pmkisan.gov.in](https://pmkisan.gov.in) par jaayein.
   - **'Know Your Status'** par click karein.
   - Registration number / Aadhaar number daalein aur OTP verify karein.

4. **3 Zaroori Kaam (Mandatory):**
   - **e-KYC:** Portal par OTP ya CSC center par biometric se e-KYC poora karein.
   - **Land Seeding:** Aapki zameen ka record verified hona zaroori hai.
   - **Aadhaar Bank Seeding:** Bank account NPCI se linked hona chahiye.

💡 **Follow-up:** Kya aapko pichli kist mil gayi hai ya status check karne mein madad chahiye?""",
        "en": """### 🌾 Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) Guide

1. **Overview & Financial Benefit:**
   - Eligible farmer families receive **₹6,000 per year** in 3 equal four-monthly installments of ₹2,000 each.
   - Direct Benefit Transfer (DBT) deposited directly to the farmer's Aadhaar-linked bank account.

2. **Official Portal:**
   - [pmkisan.gov.in](https://pmkisan.gov.in)

3. **How to Check Beneficiary Status:**
   - Visit [pmkisan.gov.in](https://pmkisan.gov.in) and select **'Know Your Status'**.
   - Enter your Registration Number and Captcha, then verify the OTP.

4. **Mandatory Eligibility Requirements:**
   - Completed e-KYC (via Aadhaar OTP or Biometric at CSC).
   - Land Seeding verified with land revenue records.
   - Active bank account linked with NPCI / Aadhaar seeding.

💡 **Tip:** If your installment has paused, verify your Land Seeding and e-KYC status immediately on the portal.""",
        "bho": """### 🌾 प्रधानमंत्री किसान सम्मान निधि योजना (PM-KISAN)

1. **योजना के लाभ:**
   - किसान भाई लोगन के साल भर में **₹6,000** तीन किस्त (₹2,000 - ₹2,000) में मिलेला।
   - रुपया सीधे बैंक खाता में सरकार ट्रांसफर करेले।

2. **सरकारी वेबसाइट:**
   - [pmkisan.gov.in](https://pmkisan.gov.in)

3. **स्टेटस कइसे देखब:**
   - वेबसाइट पर जाके **'Know Your Status'** दबाईं।
   - आपन रजिस्ट्रेशन नंबर डाल के OTP भरीं।

4. **तीन गो ज़रूरी काम:**
   - e-KYC करावल बहुत ज़रूरी बा।
   - जमीन के रसीद (Land Record) चढ़ल होखे के चाहीं।
   - बैंक खाता आधार से लिंक होखे के चाहीं।"""
    },

    "ayushman": {
        "keywords": ["ayushman", "golden card", "pmjay", "5 lakh", "swasthya", "health card", "hospital"],
        "hi": """### 🏥 आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY)

1. **योजना का मुख्य लाभ:**
   - प्रत्येक पात्र परिवार को प्रति वर्ष **₹5,00,000 (पाँच लाख रुपये)** तक का मुफ़्त कैशलेस इलाज मिलता है।
   - देश भर के सभी सूचीबद्ध (Empaneled) सरकारी और निजी अस्पतालों में भर्ती होने पर इलाज पूरी तरह मुफ़्त होता है।

2. **पात्रता की जाँच (Eligibility Check):**
   - आधिकारिक पोर्टल: [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in)
   - राशन कार्ड नंबर या आधार नंबर दर्ज करके अपनी पात्रता चेक करें।

3. **आयुष्मान कार्ड (Golden Card) कैसे बनवाएं:**
   - पोर्टल पर स्वयं आधार OTP के जरिए e-KYC करके कार्ड डाउनलोड कर सकते हैं।
   - या नजदीकी जन सेवा केंद्र (CSC) या सरकारी अस्पताल के आयुष्मान मित्र काउंटर पर जाएँ।
   - **ज़रूरी कागजात:** आधार कार्ड और राशन कार्ड।

💡 **हेल्पलाइन नंबर:** 14555 (टोल फ्री)।""",
        "hinglish": """### 🏥 Ayushman Bharat PM-JAY (Golden Card) Details

1. **Benefits:**
   - Har eligible family ko har saal **₹5 Lakh** tak ka free cashless hospital treatment milta hai.
   - Government aur approved private hospitals dono mein yeh suvidha uplabdh hai.

2. **Eligibility Kaise Check Karein:**
   - Official portal: [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in)
   - Apna Mobile number, Aadhaar number ya Ration Card number daal kar check karein.

3. **Card Banwane Ka Tarika:**
   - Self Service: [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in) par Aadhaar OTP se e-KYC karke turant card download karein.
   - Offline: Apne paas ke CSC Center ya Government Hospital ke 'Ayushman Mitra' desk par jaayein.
   - **Documents:** Aadhaar Card + Ration Card.

💡 **National Toll-Free Helpline:** 14555.""",
        "en": """### 🏥 Ayushman Bharat PM-JAY (Ayushman Card) Guide

1. **Key Benefits:**
   - Provides health coverage up to **₹5,00,000 per family per year** for secondary and tertiary hospitalization.
   - 100% cashless treatment at empaneled public and private hospitals across India.

2. **Check Your Eligibility:**
   - Official portal: [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in)
   - Verify using your Aadhaar number, Ration Card, or Family ID.

3. **How to Generate Your Ayushman Card:**
   - Complete digital e-KYC using Aadhaar OTP on the beneficiary portal and download your card.
   - Alternatively, visit your nearest Common Service Centre (CSC) or hospital Ayushman Helpdesk.
   - **Required Documents:** Aadhaar card and Ration card.

💡 **National Helpline:** 14555 (Toll-Free).""",
        "bho": """### 🏥 आयुष्मान भारत (गोल्डन कार्ड) योजना - 5 लाख के मुफ्त इलाज

1. **योजना के फायदा:**
   - परिवार के हर साल **₹5,00,000 (पाँच लाख रुपया)** तक के मुफ्त इलाज मिलेला।
   - सरकारी भा प्राइवेट अस्पताल में भर्ती भइला पर एक रुपया ना लागेला।

2. **कार्ड कइसे बनी:**
   - वेबसाइट [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in) पर जाईं।
   - आपन राशन कार्ड भा आधार नंबर डाल के नाम खोजीं।
   - आधार OTP से e-KYC करीं आ कार्ड डाउनलोड कर लीं।
   - भा नजदीकी CSC केंद्र भा सरकारी अस्पताल में जाके बनवा लीं।

💡 **टोल फ्री नंबर:** 14555 पर फोन कर सकत बानी।"""
    },

    "job_interview": {
        "keywords": ["interview", "job", "introduce yourself", "resume", "naukri", "rozgar", "career"],
        "hi": """### 💼 जॉब इंटरव्यू में 'Tell Me About Yourself' का प्रभावी उत्तर कैसे दें

इंटरव्यू की शुरुआत का यह सबसे महत्वपूर्ण प्रश्न होता है। इसे **वर्तमान, अतीत और भविष्य (Present, Past, Future)** फॉर्मूले से बोलें:

1. **अभिवादन और वर्तमान स्थिति (Present):**
   - "Good morning / afternoon Sir/Ma'am. My name is [आपका नाम]. I have completed my [आपकी डिग्री/कोर्स] from [कॉलेज/यूनिवर्सिटी] with a focus on [आपका मुख्य विषय]."

2. **अतीत के अनुभव व कौशल (Past & Skills):**
   - "During my studies / past work, I developed strong skills in [अपने मुख्य 2-3 स्किल्स, जैसे: Customer Service / Python / Accounting / Problem Solving]. I also completed a project on [आपके प्रोजेक्ट का नाम]."

3. **भविष्य और इस कंपनी में रुचि (Future & Why This Role):**
   - "I am enthusiastic about this role because it aligns with my skills and provides an opportunity to contribute effectively to your organization."

4. **महत्वपूर्ण टिप्स:**
   - उत्तर 60 से 90 सेकंड में समाप्त करें।
   - मुस्कुराएं और आत्मविश्वास के साथ आई कॉन्टैक्ट बनाए रखें।
   - अपने बारे में ऐसी बातें बताएं जो आपके रिज्यूमे में हाइलाइटेड हों।

💡 **क्या आप किसी विशेष पद (जैसे Data Analyst, Sales, Teacher, Banking) के लिए इंटरव्यू दे रहे हैं? मुझे बताएं, हम उसी अनुसार तैयारी करेंगे!**""",
        "hinglish": """### 💼 Job Interview Prep: 'Introduce Yourself' Formula

Interview mein **Present - Past - Future** model use karke smart answer dein:

1. **Greeting & Present (30 Seconds):**
   - *"Hello Sir/Ma'am, thank you for this opportunity. My name is [Aapka Naam]. Currently, I have completed my [Course/Degree] in [Field] from [College/University]."*

2. **Skills & Projects (30 Seconds):**
   - *"Over the past few months/years, I have gained hands-on experience in [Apne 2-3 key skills, e.g., Communication, Sales, Programming, Accounting]. I also successfully worked on a project where I [Achieve ki gayi cheez]."*

3. **Why this company & role (20 Seconds):**
   - *"I am very excited about this opportunity at [Company Name] because it matches my strengths and I am eager to contribute to your team's success."*

4. **Golden Tips:**
   - Confident voice aur gentle smile rakhein.
   - Answer ko 1-1.5 minute ke andar rakhein.
   - Over-memorized lagne ki jagah natural lagein.

💡 **Bataiye:** Aap kis post (role) ke liye interview prepare kar rahe hain?""",
        "en": """### 💼 Mastering the 'Tell Me About Yourself' Interview Question

Follow the proven **Present - Past - Future** structure:

1. **Present (Where you are right now):**
   - *"Hello, thank you for having me. My name is [Your Name]. I am a recent graduate in [Your Degree] from [Your University] / currently working as [Current Position] with a focus on [Key Focus Area]."*

2. **Past (Relevant skills, accomplishments, projects):**
   - *"Throughout my academic/professional journey, I have developed strong competencies in [2-3 Core Skills, e.g., Java Development, Problem Solving, Financial Analysis]. One of my key accomplishments was [Brief Project/Achievement]."*

3. **Future (Why you are here today):**
   - *"I am eager to bring my skills to [Company Name] in this role, where I can contribute to your team's goals and continue growing professionally."*

💡 **Key Takeaways:**
- Keep it concise (60-90 seconds).
- Maintain steady eye contact and positive body language.
- Relate your strengths directly to the job description.

💡 **Which specific role or domain are you preparing for?**""",
        "bho": """### 💼 नौकरी के इंटरव्यू में आपन परिचय कइसे देब

इंटरव्यू में जब पूछल जाव 'Tell Me About Yourself', त एह तीन बात पर ध्यान दीं:

1. **पहिला भाग (आपन नाम आ पढ़ाई):**
   - प्रणाम सर/मैम, हमार नाम [आपन नाम] बा। हम [कॉलेज के नाम] से आपन [कोर्स के नाम] पूरा कइले बानी।

2. **दूसरका भाग (हुनर आ अनुभव):**
   - हमरा [आपन 2-3 हुनर, जइसे कंप्यूटर, हिसाब-किताब, मार्केटिंग] में बढ़ियाँ जानकारी बा।

3. **तीसरका भाग (एह नौकरी खातिर उत्साह):**
   - हम एह पद पर काम क के कंपनी के आगे बढ़ावे खातिर पूरा मेहनत से काम करे के चाहत बानी।

💡 **टिप्स:** साफ-साफ आ हिम्मत से बोलीं। कवनो डर के जरूरत नइखे।"""
    },

    "business_loan": {
        "keywords": ["mudra", "svanidhi", "dukan", "business loan", "vyapar", "street vendor", "msme", "udyam"],
        "hi": """### 🏪 छोटे दुकानदार और व्यापार के लिए सरकारी ऋण योजनाएं

1. **पीएम स्वनिधि योजना (PM SVANidhi):**
   - **किन्हें मिलता है:** रेहड़ी-पटरी वाले, छोटे फल-सब्जी विक्रेता, चाय की दुकान, फेरीवालों के लिए।
   - **ऋण राशि:**
     - पहली बार: ₹10,000 (समय पर चुकाने पर 7% ब्याज सब्सिडी)
     - दूसरी बार: ₹20,000
     - तीसरी बार: ₹50,000 तक
   - **विशेषता:** बिना किसी गारंटी (Collateral-free) के लोन।
   - **पोर्टल:** [pmsvanidhi.mohua.gov.in](https://pmsvanidhi.mohua.gov.in)

2. **प्रधानमंत्री मुद्रा योजना (PMMY):**
   - **शिशु लोन:** ₹50,000 तक (नई दुकान/छोटे काम के लिए)
   - **किशोर लोन:** ₹50,000 से ₹5,00,000 तक
   - **तरुण लोन:** ₹5,00,000 से ₹10,00,000 तक
   - किसी भी सरकारी/ग्रामीण बैंक या [udyamimitra.in](https://udyamimitra.in) पर आवेदन करें।

3. **उद्यम रजिस्ट्रेशन (Udyam Registration):**
   - सूक्ष्म, लघु एवं मध्यम व्यापार का आधिकारिक सरकारी प्रमाण पत्र।
   - पोर्टल: [udyamregistration.gov.in](https://udyamregistration.gov.in) (यह पूरी तरह **मुफ़्त** है, किसी को पैसे न दें)।

💡 **ज़रूरी कागजात:** आधार कार्ड, पैन कार्ड, बैंक पासबुक और दुकान का फोटो/किरायानामा।""",
        "hinglish": """### 🏪 Small Business & Shopkeeper Government Schemes

1. **PM SVANidhi Scheme (Street Vendors & Small Hawkers):**
   - **Loan Amount:** ₹10,000 (1st tranche), ₹20,000 (2nd tranche), and ₹50,000 (3rd tranche).
   - Digital transactions karne par monthly cashback aur timely repayment par 7% interest subsidy milti hai.
   - Portal: [pmsvanidhi.mohua.gov.in](https://pmsvanidhi.mohua.gov.in)

2. **Pradhan Mantri Mudra Yojana (PMMY):**
   - **Shishu:** Up to ₹50,000 (New small shop/startups).
   - **Kishore:** ₹50,000 to ₹5,00,000 (Business expansion).
   - **Tarun:** ₹5,00,000 to ₹10,00,000.
   - Kisi bhi nationalized bank, regional rural bank (RRB) ya [udyamimitra.in](https://udyamimitra.in) par apply kar sakte hain.

3. **Udyam Registration:**
   - Apni dukan ya vyapar ka official MSME Certificate [udyamregistration.gov.in](https://udyamregistration.gov.in) par bilkul **FREE** banta hai.

💡 **Documents Needed:** Aadhaar Card, PAN Card, Bank Passbook, aur Business address proof.""",
        "en": """### 🏪 Government Schemes for Small Businesses and Retailers

1. **PM SVANidhi (Street Vendors AtmaNirbhar Nidhi):**
   - Tailored micro-credit facility for urban/semi-urban street vendors and small traders.
   - **Loan tranches:** ₹10,000 (Initial), ₹20,000 (Second), and ₹50,000 (Third).
   - Includes 7% interest subsidy on timely repayment and digital cashback rewards.
   - Portal: [pmsvanidhi.mohua.gov.in](https://pmsvanidhi.mohua.gov.in)

2. **Pradhan Mantri Mudra Yojana (PMMY):**
   - **Shishu:** Loans up to ₹50,000 for setting up small shops.
   - **Kishore:** Loans from ₹50,000 to ₹5,00,000 for purchasing inventory/machinery.
   - **Tarun:** Loans from ₹5,00,000 to ₹10,00,000 for established small enterprises.
   - Apply at any commercial bank or via the JanSamarth / Udyamimitra portal.

3. **Udyam MSME Registration:**
   - Free formal registration on [udyamregistration.gov.in](https://udyamregistration.gov.in) providing access to collateral-free credit and government tenders.

💡 **Required Documents:** Aadhaar Card, PAN Card, active bank account, and proof of business premises.""",
        "bho": """### 🏪 छोटा दुकानदार आ व्यापार खातिर सरकारी लोन

1. **पीएम स्वनिधि योजना (PM SVANidhi):**
   - रेहड़ी-ठेला आ छोटा दुकानदारन खातिर।
   - पहिले ₹10,000, समय से भरला पर ₹20,000 आ बाद में ₹50,000 तक के लोन मिलेला।
   - बिना कवनो गारंटी के लोन।

2. **प्रधानमंत्री मुद्रा योजना:**
   - **शिशु लोन:** ₹50,000 तक छोटा दुकान शुरू करे खातिर।
   - **किशोर लोन:** ₹5,00,000 तक दुकान बढ़वे खातिर।
   - नजदीकी बैंक शाखा में जाके आवेदन क सकत बानी।

3. **कागजात:**
   - आधार कार्ड, पैन कार्ड, बैंक पासबुक आ दुकान के फोटो।"""
    }
}

def find_verified_answer(query: str, language: str = "hi") -> dict | None:
    """Finds matching verified knowledge base answer if query matches key topics."""
    query_lower = query.lower()
    lang_key = language.lower()
    if lang_key not in ["hi", "hinglish", "en", "bho"]:
        lang_key = "hi"

    for topic_key, topic_data in VERIFIED_KNOWLEDGE.items():
        if any(keyword in query_lower for keyword in topic_data["keywords"]):
            answer_text = topic_data.get(lang_key) or topic_data.get("hi")
            return {
                "topic": topic_key,
                "text": answer_text,
                "language": lang_key
            }
    return None
