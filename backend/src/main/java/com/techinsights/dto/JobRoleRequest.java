package com.techinsights.dto;

public class JobRoleRequest {
    private Long companyId;
    private String roleName;
    private String skills;
    private String salaryRange;
    private String description;
    
    public JobRoleRequest() {}
    
    public JobRoleRequest(Long companyId, String roleName, String skills, 
                         String salaryRange, String description) {
        this.companyId = companyId;
        this.roleName = roleName;
        this.skills = skills;
        this.salaryRange = salaryRange;
        this.description = description;
    }
    
    public Long getCompanyId() {
        return companyId;
    }
    
    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
    }
    
    public String getRoleName() {
        return roleName;
    }
    
    public void setRoleName(String roleName) {
        this.roleName = roleName;
    }
    
    public String getSkills() {
        return skills;
    }
    
    public void setSkills(String skills) {
        this.skills = skills;
    }
    
    public String getSalaryRange() {
        return salaryRange;
    }
    
    public void setSalaryRange(String salaryRange) {
        this.salaryRange = salaryRange;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
}