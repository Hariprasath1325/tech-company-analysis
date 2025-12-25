package com.techinsights.controller;

import com.techinsights.dto.JobRoleRequest;
import com.techinsights.model.JobRole;
import com.techinsights.service.JobRoleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/job-roles")
@CrossOrigin(origins = "*")
public class JobRoleController {
    
    @Autowired
    private JobRoleService jobRoleService;
    
    @GetMapping("/company/{companyId}")
    public ResponseEntity<List<JobRole>> getJobRolesByCompany(@PathVariable Long companyId) {
        return ResponseEntity.ok(jobRoleService.getJobRolesByCompany(companyId));
    }
    
    @PostMapping
    public ResponseEntity<JobRole> createJobRole(@RequestBody JobRoleRequest request) {
        return ResponseEntity.ok(jobRoleService.createJobRole(request));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<JobRole> updateJobRole(@PathVariable Long id, @RequestBody JobRoleRequest request) {
        return ResponseEntity.ok(jobRoleService.updateJobRole(id, request));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJobRole(@PathVariable Long id) {
        jobRoleService.deleteJobRole(id);
        return ResponseEntity.noContent().build();
    }
}