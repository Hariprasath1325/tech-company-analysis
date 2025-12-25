package com.techinsights.dto;

public class AdminLoginResponse {
    private boolean success;
    private String message;
    private String fullName;
    private Long adminId;
    
    public AdminLoginResponse() {}
    
    public AdminLoginResponse(boolean success, String message, String fullName, Long adminId) {
        this.success = success;
        this.message = message;
        this.fullName = fullName;
        this.adminId = adminId;
    }
    
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public String getFullName() {
        return fullName;
    }
    
    public void setFullName(String fullName) {
        this.fullName = fullName;
    }
    
    public Long getAdminId() {
        return adminId;
    }
    
    public void setAdminId(Long adminId) {
        this.adminId = adminId;
    }
}