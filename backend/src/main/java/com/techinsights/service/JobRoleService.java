package com.techinsights.service;

import com.techinsights.dto.JobRoleRequest;
import com.techinsights.model.Company;
import com.techinsights.model.JobRole;
import com.techinsights.repository.CompanyRepository;
import com.techinsights.repository.JobRoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class JobRoleService {
    
    private final JobRoleRepository jobRoleRepository;
    private final CompanyRepository companyRepository;
    
    @Autowired
    public JobRoleService(JobRoleRepository jobRoleRepository, 
                          CompanyRepository companyRepository) {
        this.jobRoleRepository = jobRoleRepository;
        this.companyRepository = companyRepository;
    }
    
    public List<JobRole> getJobRolesByCompany(Long companyId) {
        if (!companyRepository.existsById(companyId)) {
            throw new RuntimeException("Company not found with id: " + companyId);
        }
        return jobRoleRepository.findByCompanyId(companyId);
    }
    
    public JobRole createJobRole(JobRoleRequest request) {
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new RuntimeException("Company not found with id: " + request.getCompanyId()));
        
        JobRole jobRole = new JobRole();
        jobRole.setRoleName(request.getRoleName());
        jobRole.setSkills(request.getSkills());
        jobRole.setSalaryRange(request.getSalaryRange());
        jobRole.setDescription(request.getDescription());
        jobRole.setCompany(company);
        
        return jobRoleRepository.save(jobRole);
    }
    
    public JobRole updateJobRole(Long id, JobRoleRequest request) {
        JobRole jobRole = jobRoleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job role not found with id: " + id));
        
        jobRole.setRoleName(request.getRoleName());
        jobRole.setSkills(request.getSkills());
        jobRole.setSalaryRange(request.getSalaryRange());
        jobRole.setDescription(request.getDescription());
        
        return jobRoleRepository.save(jobRole);
    }
    
    public void deleteJobRole(Long id) {
        if (!jobRoleRepository.existsById(id)) {
            throw new RuntimeException("Job role not found with id: " + id);
        }
        jobRoleRepository.deleteById(id);
    }
    
    public List<JobRole> getAllJobRoles() {
        return jobRoleRepository.findAll();
    }
    
    public JobRole getJobRoleById(Long id) {
        return jobRoleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job role not found with id: " + id));
    }
}