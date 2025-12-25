package com.techinsights.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "companies")
public class Company {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String industry;
    
    @Column(nullable = false)
    private Integer foundedYear;
    
    @Column(nullable = false)
    private Integer standardsScore;
    
    @Column(length = 1000)
    private String description;
    
    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<HiringData> hiringDataList = new ArrayList<>();
    
    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<JobRole> jobRoles = new ArrayList<>();
    
    // Constructors
    public Company() {}
    
    public Company(Long id, String name, String industry, Integer foundedYear, 
                   Integer standardsScore, String description) {
        this.id = id;
        this.name = name;
        this.industry = industry;
        this.foundedYear = foundedYear;
        this.standardsScore = standardsScore;
        this.description = description;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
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
    
    public List<HiringData> getHiringDataList() {
        return hiringDataList;
    }
    
    public void setHiringDataList(List<HiringData> hiringDataList) {
        this.hiringDataList = hiringDataList;
    }
    
    public List<JobRole> getJobRoles() {
        return jobRoles;
    }
    
    public void setJobRoles(List<JobRole> jobRoles) {
        this.jobRoles = jobRoles;
    }
}