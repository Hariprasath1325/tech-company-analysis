package com.techinsights.dto;

public class CompanyRequest {
    private String name;
    private String industry;
    private Integer foundedYear;
    private Integer standardsScore;
    private String description;
    
    public CompanyRequest() {}
    
    public CompanyRequest(String name, String industry, Integer foundedYear, 
                         Integer standardsScore, String description) {
        this.name = name;
        this.industry = industry;
        this.foundedYear = foundedYear;
        this.standardsScore = standardsScore;
        this.description = description;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getIndustry() {
        return industry;
    }
    
    public void setIndustry(String industry) {
        this.industry = industry;
    }
    
    public Integer getFoundedYear() {
        return foundedYear;
    }
    
    public void setFoundedYear(Integer foundedYear) {
        this.foundedYear = foundedYear;
    }
    
    public Integer getStandardsScore() {
        return standardsScore;
    }
    
    public void setStandardsScore(Integer standardsScore) {
        this.standardsScore = standardsScore;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
}