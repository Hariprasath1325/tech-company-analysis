package com.techinsights.service;

import com.techinsights.dto.HiringDataRequest;
import com.techinsights.model.Company;
import com.techinsights.model.HiringData;
import com.techinsights.repository.CompanyRepository;
import com.techinsights.repository.HiringDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class HiringDataService {
    
    private final HiringDataRepository hiringDataRepository;
    private final CompanyRepository companyRepository;
    
    @Autowired
    public HiringDataService(HiringDataRepository hiringDataRepository, 
                             CompanyRepository companyRepository) {
        this.hiringDataRepository = hiringDataRepository;
        this.companyRepository = companyRepository;
    }
    
    public List<HiringData> getHiringDataByCompany(Long companyId) {
        if (!companyRepository.existsById(companyId)) {
            throw new RuntimeException("Company not found with id: " + companyId);
        }
        return hiringDataRepository.findByCompanyIdOrderByYearAsc(companyId);
    }
    
    public HiringData createHiringData(HiringDataRequest request) {
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new RuntimeException("Company not found with id: " + request.getCompanyId()));
        
        HiringData hiringData = new HiringData();
        hiringData.setYear(request.getYear());
        hiringData.setHiringCount(request.getHiringCount());
        hiringData.setCompany(company);
        
        return hiringDataRepository.save(hiringData);
    }
    
    public HiringData updateHiringData(Long id, HiringDataRequest request) {
        HiringData hiringData = hiringDataRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hiring data not found with id: " + id));
        
        hiringData.setYear(request.getYear());
        hiringData.setHiringCount(request.getHiringCount());
        
        return hiringDataRepository.save(hiringData);
    }
    
    public void deleteHiringData(Long id) {
        if (!hiringDataRepository.existsById(id)) {
            throw new RuntimeException("Hiring data not found with id: " + id);
        }
        hiringDataRepository.deleteById(id);
    }
    
    public List<HiringData> getAllHiringData() {
        return hiringDataRepository.findAll();
    }
}