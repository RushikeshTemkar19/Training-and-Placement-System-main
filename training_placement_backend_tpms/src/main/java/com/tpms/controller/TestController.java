package com.tpms.controller;

import com.tpms.dto.ApiResponse;
import com.tpms.entity.Application;
import com.tpms.enums.PlacementStatus;
import com.tpms.repository.ApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
public class TestController {
    
    private final ApplicationRepository applicationRepository;
    
    @GetMapping("/status")
    public ResponseEntity<String> testStatus() {
        return ResponseEntity.ok("Backend is running!");
    }
    
    @PutMapping("/application/{id}/status/{status}")
    public ResponseEntity<ApiResponse<String>> testUpdateStatus(@PathVariable Long id, @PathVariable String status) {
        try {
            Application app = applicationRepository.findById(id).orElse(null);
            if (app == null) {
                return ResponseEntity.ok(new ApiResponse<>(java.time.Instant.now(), "Application not found", "ERROR", null));
            }
            
            PlacementStatus newStatus = PlacementStatus.valueOf(status.toUpperCase());
            app.setStatus(newStatus);
            applicationRepository.save(app);
            
            return ResponseEntity.ok(new ApiResponse<>(java.time.Instant.now(), "Status updated successfully", "SUCCESS", "Updated to " + status));
        } catch (Exception e) {
            return ResponseEntity.ok(new ApiResponse<>(java.time.Instant.now(), "Error: " + e.getMessage(), "ERROR", null));
        }
    }
}