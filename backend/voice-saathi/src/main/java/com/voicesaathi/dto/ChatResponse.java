package com.voicesaathi.dto;

import java.time.Instant;
import java.util.List;

public class ChatResponse {
    private String response;
    private String cleanSpeechText;
    private String language;
    private String conversationId;
    private String timestamp;
    private boolean isMock;
    private List<String> suggestedFollowups;

    public ChatResponse() {
        this.timestamp = Instant.now().toString();
    }

    public ChatResponse(String response, String cleanSpeechText, String language, String conversationId, boolean isMock) {
        this.response = response;
        this.cleanSpeechText = cleanSpeechText;
        this.language = language;
        this.conversationId = conversationId;
        this.isMock = isMock;
        this.timestamp = Instant.now().toString();
    }

    public String getResponse() { return response; }
    public void setResponse(String response) { this.response = response; }

    public String getCleanSpeechText() { return cleanSpeechText; }
    public void setCleanSpeechText(String cleanSpeechText) { this.cleanSpeechText = cleanSpeechText; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getConversationId() { return conversationId; }
    public void setConversationId(String conversationId) { this.conversationId = conversationId; }

    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }

    public boolean isMock() { return isMock; }
    public void setMock(boolean mock) { isMock = mock; }

    public List<String> getSuggestedFollowups() { return suggestedFollowups; }
    public void setSuggestedFollowups(List<String> suggestedFollowups) { this.suggestedFollowups = suggestedFollowups; }
}
