package com.techinsights.service;

import com.techinsights.dto.AdminLoginRequest;
import com.techinsights.dto.AdminLoginResponse;
import com.techinsights.model.Admin;
import com.techinsights.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AdminService {
    
    private final AdminRepository adminRepository;
    
    @Autowired
    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }
    
    public AdminLoginResponse login(AdminLoginRequest request) {
        Optional<Admin> adminOpt = adminRepository.findByUsername(request.getUsername());
        
        if (adminOpt.isPresent()) {
            Admin admin = adminOpt.get();
            if (admin.getPassword().equals(request.getPassword())) {
                return new AdminLoginResponse(true, "Login successful", admin.getFullName(), admin.getId());
            }
        }
        
        return new AdminLoginResponse(false, "Invalid username or password", null, null);
    }
    
    public Admin createAdmin(Admin admin) {
        if (adminRepository.existsByUsername(admin.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        return adminRepository.save(admin);
    }
    
    public Admin getAdminById(Long id) {
        return adminRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Admin not found with id: " + id));
    }
}