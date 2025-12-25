package com.techinsights.dto;

public class HiringDataRequest {
    private Long companyId;
    private Integer year;
    private Integer hiringCount;
    
    public HiringDataRequest() {}
    
    public HiringDataRequest(Long companyId, Integer year, Integer hiringCount) {
        this.companyId = companyId;
        this.year = year;
        this.hiringCount = hiringCount;
    }
    
    public Long getCompanyId() {
        return companyId;
    }
    
    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
    }
    
    public Integer getYear() {
        return year;
    }
    
    public void setYear(Integer year) {
        this.year = year;
    }
    
    public Integer getHiringCount() {
        return hiringCount;
    }
    
    public void setHiringCount(Integer hiringCount) {
        this.hiringCount = hiringCount;
    }
}