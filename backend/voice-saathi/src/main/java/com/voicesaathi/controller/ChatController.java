package com.voicesaathi.controller;

import com.voicesaathi.dto.ChatRequest;
import com.voicesaathi.dto.ChatResponse;
import com.voicesaathi.dto.HealthResponse;
import com.voicesaathi.service.GeminiService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ChatController {

    private final GeminiService geminiService;

    public ChatController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @GetMapping("/health")
    public ResponseEntity<HealthResponse> healthCheck() {
        return ResponseEntity.ok(new HealthResponse(
                "UP",
                "Voice Saathi Spring Boot Service",
                geminiService.isGeminiConfigured(),
                geminiService.getGeminiModel(),
                "1.0.0"
        ));
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@Valid @RequestBody ChatRequest request) {
        ChatResponse response = geminiService.processChat(
                request.getMessage(),
                request.getLanguage(),
                request.getConversationId()
        );
        return ResponseEntity.ok(response);
    }

    @PostMapping("/chat/clear")
    public ResponseEntity<Map<String, String>> clearChat(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(Map.of(
                "status", "success",
                "message", "Conversation cleared successfully"
        ));
    }
}
