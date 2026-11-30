package com.voicesaathi.dto;

public class HealthResponse {
    private String status;
    private String appName;
    private boolean geminiConfigured;
    private String model;
    private String version;

    public HealthResponse() {}

    public HealthResponse(String status, String appName, boolean geminiConfigured, String model, String version) {
        this.status = status;
        this.appName = appName;
        this.geminiConfigured = geminiConfigured;
        this.model = model;
        this.version = version;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAppName() { return appName; }
    public void setAppName(String appName) { this.appName = appName; }

    public boolean isGeminiConfigured() { return geminiConfigured; }
    public void setGeminiConfigured(boolean geminiConfigured) { this.geminiConfigured = geminiConfigured; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public String getVersion() { return version; }
    public void setVersion(String version) { this.version = version; }
}
