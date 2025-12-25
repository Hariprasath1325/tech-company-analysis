package com.techinsights.service;

import com.techinsights.dto.CompanyRequest;
import com.techinsights.model.Company;
import com.techinsights.repository.CompanyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CompanyService {
    
    private final CompanyRepository companyRepository;
    
    @Autowired
    public CompanyService(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }
    
    public List<Company> getAllCompanies() {
        return companyRepository.findByOrderByStandardsScoreDesc();
    }
    
    public Company getCompanyById(Long id) {
        return companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found with id: " + id));
    }
    
    public Company createCompany(CompanyRequest request) {
        Company company = new Company();
        company.setName(request.getName());
        company.setIndustry(request.getIndustry());
        company.setFoundedYear(request.getFoundedYear());
        company.setStandardsScore(request.getStandardsScore());
        company.setDescription(request.getDescription());
        return companyRepository.save(company);
    }
    
    public Company updateCompany(Long id, CompanyRequest request) {
        Company company = getCompanyById(id);
        company.setName(request.getName());
        company.setIndustry(request.getIndustry());
        company.setFoundedYear(request.getFoundedYear());
        company.setStandardsScore(request.getStandardsScore());
        company.setDescription(request.getDescription());
        return companyRepository.save(company);
    }
    
    public void deleteCompany(Long id) {
        if (!companyRepository.existsById(id)) {
            throw new RuntimeException("Company not found with id: " + id);
        }
        companyRepository.deleteById(id);
    }
    
    public List<Company> getCompaniesByIndustry(String industry) {
        return companyRepository.findByIndustry(industry);
    }
}