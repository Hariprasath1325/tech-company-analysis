package com.techinsights.repository;

import com.techinsights.model.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    List<Company> findByOrderByStandardsScoreDesc();
    List<Company> findByIndustry(String industry);
}