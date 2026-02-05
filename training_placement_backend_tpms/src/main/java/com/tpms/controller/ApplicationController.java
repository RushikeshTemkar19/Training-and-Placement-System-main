package com.tpms.controller;

// Spring Framework imports
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// Project-specific imports
import com.tpms.dto.ApiResponse;
import com.tpms.dto.ApplicationDto;
import com.tpms.service.ApplicationService;

// Lombok for dependency injection
import lombok.RequiredArgsConstructor;

// Java standard library
import java.util.List;

/**
 * REST Controller for managing job applications
 * 
 * Handles HTTP requests for:
 * - Student job applications (create, view, delete)
 * - Recruiter application management (view, update status)
 * - Email notifications for selected candidates
 * 
 * Base URL: /api/applications
 * 
 * Security: Protected by JWT authentication
 * Role-based access: Students can manage their applications,
 * Recruiters can manage applications for their jobs
 */
@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor  // Lombok: generates constructor for final fields
public class ApplicationController {
    
    // Dependency injection of application service layer
    private final ApplicationService applicationService;

    /**
     * Get all applications for a specific student
     * 
     * @param sid Student ID
     * @return List of applications with job details and status
     * 
     * HTTP: GET /api/applications/student/{sid}
     * Access: Student (own applications) or Admin
     */
    @GetMapping("/student/{sid}")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getByStudent(@PathVariable("sid") Long sid) {
        return ResponseEntity.ok(applicationService.getByStudent(sid));
    }

    /**
     * Get all applications for jobs posted by a specific recruiter
     * 
     * @param rid Recruiter ID
     * @return List of applications for recruiter's job postings
     * 
     * HTTP: GET /api/applications/recruiter/{rid}
     * Access: Recruiter (own job applications) or Admin
     */
    @GetMapping("/recruiter/{rid}")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getByRecruiter(@PathVariable("rid") Long rid) {
        return ResponseEntity.ok(applicationService.getByRecruiter(rid));
    }

    /**
     * Get applications for a recruiter filtered by status
     * 
     * @param rid Recruiter ID
     * @param status Application status (APPLIED, SHORTLISTED, SELECTED, REJECTED)
     * @return Filtered list of applications
     * 
     * HTTP: GET /api/applications/recruiter/{rid}/status/{status}
     * Access: Recruiter or Admin
     */
    @GetMapping("/recruiter/{rid}/status/{status}")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getByRecruiterAndStatus(@PathVariable Long rid, @PathVariable String status) {
        return ResponseEntity.ok(applicationService.getByRecruiterAndStatus(rid, status));
    }

    /**
     * Submit a new job application
     * 
     * @param studentId ID of the applying student
     * @param jobId ID of the job being applied to
     * @return Success response with application details
     * 
     * HTTP: POST /api/applications/apply
     * Body: studentId and jobId as request parameters
     * Access: Student only
     * 
     * Business Rules:
     * - Student cannot apply to same job twice
     * - Job must be active and not expired
     * - Student profile must be complete
     */
    @PostMapping("/apply")
    public ResponseEntity<ApiResponse<?>> apply(@RequestParam Long studentId, @RequestParam Long jobId) {
        return ResponseEntity.status(201).body(applicationService.apply(studentId, jobId));
    }

    /**
     * Update application status (recruiter action)
     * 
     * @param id Application ID
     * @param status New status (SHORTLISTED, SELECTED, REJECTED)
     * @return Success response
     * 
     * HTTP: PUT /api/applications/{id}/status/{status}
     * Access: Recruiter (for their job applications) or Admin
     * 
     * Status Flow: APPLIED → SHORTLISTED → SELECTED/REJECTED
     */
    @PutMapping("/{id}/status/{status}")
    public ResponseEntity<ApiResponse<?>> updateStatus(@PathVariable Long id, @PathVariable String status) {
        return ResponseEntity.ok(applicationService.updateStatus(id, status));
    }

    /**
     * Delete/withdraw an application
     * 
     * @param id Application ID to delete
     * @return Success response
     * 
     * HTTP: DELETE /api/applications/{id}
     * Access: Student (own applications) or Admin
     * 
     * Note: Only applications with status 'APPLIED' can be withdrawn
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.delete(id));
    }
    
    /**
     * Health check endpoint for testing API connectivity
     * 
     * @return Simple success message
     * 
     * HTTP: GET /api/applications/test
     * Access: Public (for testing purposes)
     */
    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Application API is working!");
    }
    
    /**
     * Send selection email to shortlisted candidate
     * 
     * @param id Application ID of shortlisted candidate
     * @return Success response with email status
     * 
     * HTTP: POST /api/applications/{id}/send-email
     * Access: Recruiter or Admin
     * 
     * Prerequisites:
     * - Application status must be 'SHORTLISTED'
     * - Student must have valid email address
     * - SMTP configuration must be properly set up
     */
    @PostMapping("/{id}/send-email")
    public ResponseEntity<ApiResponse<String>> sendEmail(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.sendSelectionEmail(id));
    }
}
