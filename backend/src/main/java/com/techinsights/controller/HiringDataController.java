package com.techinsights.controller;

import com.techinsights.dto.HiringDataRequest;
import com.techinsights.model.HiringData;
import com.techinsights.service.HiringDataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hiring-data")
@CrossOrigin(origins = "*")
public class HiringDataController {
    
    @Autowired
    private HiringDataService hiringDataService;
    
    @GetMapping("/company/{companyId}")
    public ResponseEntity<List<HiringData>> getHiringDataByCompany(@PathVariable Long companyId) {
        return ResponseEntity.ok(hiringDataService.getHiringDataByCompany(companyId));
    }
    
    @PostMapping
    public ResponseEntity<HiringData> createHiringData(@RequestBody HiringDataRequest request) {
        return ResponseEntity.ok(hiringDataService.createHiringData(request));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHiringData(@PathVariable Long id) {
        hiringDataService.deleteHiringData(id);
        return ResponseEntity.noContent().build();
    }
}