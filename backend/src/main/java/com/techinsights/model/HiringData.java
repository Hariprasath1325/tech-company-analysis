package com.techinsights.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "hiring_data")
public class HiringData {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Integer year;
    
    @Column(nullable = false)
    private Integer hiringCount;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    @JsonIgnore
    private Company company;
    
    // Constructors
    public HiringData() {}
    
    public HiringData(Long id, Integer year, Integer hiringCount, Company company) {
        this.id = id;
        this.year = year;
        this.hiringCount = hiringCount;
        this.company = company;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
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
    
    public Company getCompany() {
        return company;
    }
    
    public void setCompany(Company company) {
        this.company = company;
    }
}