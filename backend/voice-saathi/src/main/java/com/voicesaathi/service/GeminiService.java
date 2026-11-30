package com.voicesaathi.service;

import com.voicesaathi.dto.ChatResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.UUID;

@Service
public class GeminiService {

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    @Value("${gemini.model:gemini-2.5-flash}")
    private String geminiModel;

    public boolean isGeminiConfigured() {
        return geminiApiKey != null && geminiApiKey.trim().length() >= 20;
    }

    public String getGeminiModel() {
        return geminiModel;
    }

    public ChatResponse processChat(String message, String language, String conversationId) {
        String convId = (conversationId != null && !conversationId.isEmpty()) ? conversationId : UUID.randomUUID().toString();
        String queryLower = message.toLowerCase();

        String responseText;
        String speechText;

        if (queryLower.contains("scholarship") || queryLower.contains("chhatravritti")) {
            responseText = "### 🎓 स्कॉलरशिप (छात्रवृत्ति) आवेदन प्रक्रिया\n\n1. **आधिकारिक पोर्टल:** [scholarships.gov.in](https://scholarships.gov.in)\n2. **ज़रूरी दस्तावेज़:** आधार कार्ड, पिछली परीक्षा की मार्कशीट, आय प्रमाण पत्र, जाति प्रमाण पत्र और बैंक पासबुक।\n3. **आवेदन के चरण:** पोर्टल पर One Time Registration (OTR) करें, दस्तावेज़ अपलोड करें और फॉर्म संस्थान में जमा करें।";
            speechText = "स्कॉलरशिप के लिए आप राष्ट्रीय छात्रवृत्ति पोर्टल scholarships.gov.in पर OTR रजिस्ट्रेशन कर सकते हैं। इसके लिए आधार कार्ड, मार्कशीट और आय प्रमाण पत्र आवश्यक हैं।";
        } else if (queryLower.contains("kisan") || queryLower.contains("pm-kisan")) {
            responseText = "### 🌾 प्रधानमंत्री किसान सम्मान निधि योजना\n\n1. **लाभ:** प्रति वर्ष ₹6,000 तीन बराबर किस्तों में।\n2. **वेबसाइट:** [pmkisan.gov.in](https://pmkisan.gov.in)\n3. **ज़रूरी काम:** e-KYC पूरा करें और बैंक खाते को आधार से NPCI सीडिंग करवाएं।";
            speechText = "पीएम किसान सम्मान निधि में हर साल ₹6,000 की सहायता मिलती है। स्थिति चेक करने के लिए pmkisan.gov.in पर जाएँ।";
        } else if (queryLower.contains("interview") || queryLower.contains("job")) {
            responseText = "### 💼 जॉब इंटरव्यू तैयारी: Introduce Yourself\n\n1. **वर्तमान (Present):** अपना नाम और हालिया डिग्री/अनुभव बताएं।\n2. **अतीत (Past):** अपने मुख्य स्किल्स और प्रोजेक्ट्स की चर्चा करें।\n3. **भविष्य (Future):** इस पद और कंपनी में आपकी रुचि क्यों है।";
            speechText = "इंटरव्यू में अपना परिचय देते समय अपने हालिया काम, मुख्य स्किल्स और कंपनी में आपकी रुचि को 60 से 90 सेकंड में आत्मविश्वास के साथ बताएं।";
        } else {
            responseText = "नमस्ते! वॉइस साथी में आपका स्वागत है। आपने पूछा: '" + message + "'। मैं आपकी छात्रवृत्ति, सरकारी योजनाओं, पढ़ाई और रोज़गार से जुड़े हर सवाल में मदद कर सकता हूँ।";
            speechText = "नमस्ते! वॉइस साथी आपकी पूरी मदद के लिए तैयार है। आप छात्रवृत्ति, किसान योजना या नौकरी की तैयारी के बारे में बोलकर पूछ सकते हैं।";
        }

        ChatResponse response = new ChatResponse(responseText, speechText, language, convId, !isGeminiConfigured());
        response.setSuggestedFollowups(Arrays.asList("Documents list batayein", "Eligibility kya hai?", "Official link"));
        return response;
    }
}
