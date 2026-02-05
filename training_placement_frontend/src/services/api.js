/**
 * API Service Layer for Training Placement Management System
 * 
 * This file contains all HTTP client configurations and API endpoint functions
 * for communicating with the Spring Boot backend.
 * 
 * Features:
 * - Axios instances with proper configuration
 * - JWT token authentication interceptors
 * - Error handling and token refresh
 * - Organized API functions by domain (auth, jobs, applications, etc.)
 * - File upload support with multipart/form-data
 * 
 * Architecture:
 * - Uses Axios for HTTP requests
 * - Environment-based API URL configuration
 * - Automatic token attachment via interceptors
 * - Consistent error handling across all endpoints
 */
import axios from "axios";

/**
 * Main API instance for JSON requests
 * Configured with base URL from environment variables
 * Default: http://localhost:8080/api for development
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" }
});

/**
 * Separate API instance for file uploads
 * Uses multipart/form-data content type for file handling
 * Required for resume uploads and other file operations
 */
export const fileApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
  headers: { "Content-Type": "multipart/form-data" }
});

/**
 * Request interceptor for main API instance
 * 
 * Automatically attaches JWT token and user ID to all requests
 * - Reads user data from localStorage
 * - Adds Authorization header with Bearer token
 * - Adds X-User-Id header for user identification
 * 
 * This ensures all API calls are authenticated without manual token handling
 */
api.interceptors.request.use((config) => {
  // Retrieve user data from localStorage
  const user = JSON.parse(localStorage.getItem("tpms_user") || "null");
  
  // Attach JWT token if available
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  
  // Attach user ID for backend user identification
  if (user && user.id) {
    config.headers["X-User-Id"] = user.id;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

/**
 * Request interceptor for file upload API instance
 * 
 * Similar to main API but only attaches JWT token
 * User ID not needed for file uploads as token contains user info
 */
fileApi.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("tpms_user") || "null");
  
  // Attach JWT token for authenticated file uploads
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

/**
 * Response interceptor for handling authentication errors
 * 
 * Automatically handles token expiration and unauthorized access:
 * - Detects 401 errors with token-related messages
 * - Clears user data from localStorage
 * - Redirects to login page if user is in protected routes
 * 
 * This provides seamless token expiration handling across the app
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle token expiration or invalid token
    if (error.response?.status === 401 && error.response?.data?.message?.includes('token')) {
      // Clear expired user data
      localStorage.removeItem("tpms_user");
      
      // Redirect to login if user is in protected routes
      if (window.location.pathname.includes('/admin') || 
          window.location.pathname.includes('/student') || 
          window.location.pathname.includes('/recruiter')) {
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

// ============================================================================
// AUTHENTICATION API
// ============================================================================

/**
 * Authentication API functions
 * 
 * Handles user login, signup, and token management
 * - Stores user data and JWT token in localStorage
 * - Validates response structure
 * - Provides consistent user object format
 */
export const authAPI = {
  /**
   * User login with email and password
   * 
   * @param {string} email - User email address
   * @param {string} password - User password
   * @returns {Object} User object with token and profile data
   * 
   * Process:
   * 1. Send credentials to backend
   * 2. Extract user data and token from response
   * 3. Store in localStorage for persistence
   * 4. Return formatted user object
   */
  login: async (email, password) => {
    const res = await api.post("/auth/signin", { email, password });
    const auth = res.data?.data;

    if (!auth) throw new Error("Invalid login response");

    const u = auth.user;

    // Create standardized user object
    const userObj = {
      id: u.id,
      fullName: u.fullName,
      email: u.email,
      role: u.role,        // ADMIN, STUDENT, RECRUITER
      phone: u.phone,
      token: auth.token,   // JWT token for API authentication
    };

    // Persist user session
    localStorage.setItem("tpms_user", JSON.stringify(userObj));
    return userObj;
  },

  /**
   * User registration/signup
   * 
   * @param {Object} payload - Registration data (name, email, password, role, etc.)
   * @returns {Object} Registration response data
   */
  signup: async (payload) => {
    const res = await api.post("/auth/signup", payload);
    return res.data?.data;
  },
};

// ============================================================================
// STUDENTS API
// ============================================================================

/**
 * Student management API functions
 * 
 * Handles student profile operations:
 * - Profile retrieval and updates
 * - Account management
 * - Basic user information CRUD
 */
export const studentsAPI = {
  /** Get student profile by user ID */
  getProfile: (id) => api.get(`/users/${id}`).then(r => r.data.data),
  
  /** Update student profile information */
  updateProfile: (id, d) => api.put(`/users/${id}`, d).then(r => r.data.data),
  
  /** Delete student account (admin only) */
  deleteAccount: (id) => api.delete(`/users/${id}`).then(r => r.data.data),
};

// ============================================================================
// JOBS API
// ============================================================================

/**
 * Job management API functions
 * 
 * Handles job posting operations:
 * - Job listing and search
 * - Job creation by recruiters
 * - Job updates and deletion
 * - Job status management
 */
export const jobsAPI = {
  /** Get all active job postings */
  getAll: () => api.get("/jobs").then(r => r.data.data),
  
  /** Create new job posting (recruiter only) */
  create: (data) => api.post("/jobs", data).then(r => r.data.data),
  
  /** Update existing job posting */
  update: (id, d) => api.put(`/jobs/${id}`, d).then(r => r.data.data),
  
  /** Delete job posting */
  delete: (id) => api.delete(`/jobs/${id}`).then(r => r.data.data),
};

// ============================================================================
// APPLICATIONS API
// ============================================================================

/**
 * Job application management API functions
 * 
 * Handles the complete application lifecycle:
 * - Student job applications
 * - Recruiter application review
 * - Status updates (shortlist, select, reject)
 * - Application withdrawal
 */
export const applicationsAPI = {
  /** Get all applications for a student */
  getByStudent: (sid) => api.get(`/applications/student/${sid}`).then(r => r.data.data),
  
  /** Get all applications for a recruiter's jobs */
  getByRecruiter: (rid) => api.get(`/applications/recruiter/${rid}`).then(r => r.data.data),
  
  /** Get recruiter applications filtered by status */
  getByRecruiterAndStatus: (rid, s) => api.get(`/applications/recruiter/${rid}/status/${s}`).then(r => r.data.data),
  
  /** Submit new job application */
  create: (sid, jid) => api.post(`/applications/apply`, null, { params: { studentId: sid, jobId: jid } }).then(r => r.data.data),
  
  /** Update application status (recruiter action) */
  updateStatus: (id, s) => api.put(`/applications/${id}/status/${s}`).then(r => r.data.data),
  
  /** Delete/withdraw application */
  delete: (id) => api.delete(`/applications/${id}`).then(r => r.data.data),
};

// ============================================================================
// TRAINING API
// ============================================================================

/**
 * Training program management API functions
 * 
 * Handles training programs and student enrollments:
 * - Training program listing
 * - Student enrollment management
 * - Training creation and updates
 * - Progress tracking
 */
export const trainingAPI = {
  /** Get all available training programs */
  getAll: () => api.get("/trainings").then(r => r.data.data),
  
  /** Get training programs enrolled by a student */
  getByStudent: (sid) => api.get(`/trainings/student/${sid}`).then(r => r.data.data),
  
  /** Create new training program (admin only) */
  create: (data) => api.post("/trainings", data).then(r => r.data.data),
  
  /** Enroll student in training program */
  enroll: (sid, tid) => api.post("/trainings/enroll", null, { params: { studentId: sid, trainingId: tid } }).then(r => r.data.data),
};

// ============================================================================
// COMPANIES API
// ============================================================================

/**
 * Company/Recruiter management API functions
 * 
 * Handles company profiles and recruiter information:
 * - Company listing and details
 * - Company profile management
 * - Recruiter-company associations
 */
export const companiesAPI = {
  /** Get all registered companies */
  getAll: () => api.get("/companies").then(r => r.data.data),
  
  /** Get company details by ID */
  getById: (id) => api.get(`/companies/${id}`).then(r => r.data.data),
  
  /** Create new company profile */
  create: (d) => api.post("/companies", d).then(r => r.data.data),
  
  /** Update company information */
  update: (id, d) => api.put(`/companies/${id}`, d).then(r => r.data.data),
  
  /** Delete company profile */
  delete: (id) => api.delete(`/companies/${id}`).then(r => r.data.data),
};

// ============================================================================
// RECRUITER PROFILE API
// ============================================================================

/**
 * Recruiter profile management API functions
 * 
 * Handles extended recruiter profile information:
 * - Company association
 * - Contact details
 * - Profile completion status
 */
export const recruiterProfileAPI = {
  /** Get recruiter profile by user ID */
  getProfile: (uid) => api.get(`/recruiter/profile/${uid}`).then(r => r.data.data),
  
  /** Update recruiter profile information */
  updateProfile: (uid, d) => api.put(`/recruiter/profile/${uid}`, d).then(r => r.data.data),
  
  /** Check if recruiter has completed profile */
  hasProfile: (uid) => api.get(`/recruiter/profile/${uid}/exists`).then(r => r.data.data),
};

// ============================================================================
// STUDENT PROFILE API
// ============================================================================

/**
 * Student profile management API functions
 * 
 * Handles extended student profile information:
 * - Academic details and skills
 * - Resume upload and download
 * - Profile completion tracking
 * - Career preferences
 */
export const studentProfileAPI = {
  /** Get student profile by user ID */
  getProfile: (uid) => api.get(`/student/profile/${uid}`).then(r => r.data.data),
  
  /** Update student profile information */
  updateProfile: (uid, d) => api.put(`/student/profile/${uid}`, d).then(r => r.data.data),
  
  /** Upload student resume file */
  uploadResume: (uid, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return fileApi.post(`/student/profile/${uid}/resume`, formData).then(r => r.data.data);
  },
  
  /** Download student resume file */
  downloadResume: (uid) => api.get(`/student/profile/${uid}/resume`, { responseType: 'blob' }),
};

// ============================================================================
// CONTACT API
// ============================================================================

/**
 * Contact form and inquiry management API functions
 * 
 * Handles contact form submissions and admin responses:
 * - Contact form creation
 * - Inquiry status management
 * - Admin response tracking
 */
export const contactAPI = {
  /** Submit new contact form inquiry */
  create: (data) => api.post("/contacts", data).then(r => r.data.data),
  
  /** Get all contact inquiries (admin only) */
  getAll: () => api.get("/contacts").then(r => r.data.data),
  
  /** Get inquiries filtered by status */
  getByStatus: (status) => api.get(`/contacts/status/${status}`).then(r => r.data.data),
  
  /** Update inquiry status (admin action) */
  updateStatus: (id, status) => api.put(`/contacts/${id}/status`, null, { params: { status } }).then(r => r.data.data),
  
  /** Delete contact inquiry */
  delete: (id) => api.delete(`/contacts/${id}`).then(r => r.data.data),
};

// ============================================================================
// ADMIN API
// ============================================================================

/**
 * Administrative management API functions
 * 
 * Comprehensive admin operations for system management:
 * - Dashboard statistics and analytics
 * - User management (students, recruiters)
 * - Job and training oversight
 * - Contact inquiry management
 * - System activity monitoring
 */
export const adminAPI = {
  // Dashboard and Analytics
  /** Get dashboard statistics (users, jobs, applications, etc.) */
  getDashboardStats: () => api.get("/admin/dashboard/stats").then(r => r.data.data),
  
  /** Get recent system activities for admin monitoring */
  getRecentActivities: () => api.get("/admin/activities/recent").then(r => r.data.data),

  // User Management
  /** Get all registered students */
  getAllStudents: () => api.get("/admin/students").then(r => r.data.data),
  
  /** Get all registered recruiters */
  getAllRecruiters: () => api.get("/admin/recruiters").then(r => r.data.data),
  
  /** Update user account status (active, suspended, etc.) */
  updateUserStatus: (uid, s) => api.put(`/admin/users/${uid}/status`, null, { params: { status: s } }).then(r => r.data.data),
  
  /** Delete user account (permanent action) */
  deleteUser: (uid) => api.delete(`/admin/users/${uid}`).then(r => r.data.data),

  // Job Management
  /** Get all job postings for admin oversight */
  getAllJobs: () => api.get("/admin/jobs").then(r => r.data.data),
  
  /** Update job posting status (active, closed, etc.) */
  updateJobStatus: (jid, s) => api.put(`/admin/jobs/${jid}/status`, null, { params: { status: s } }).then(r => r.data.data),
  
  /** Delete job posting */
  deleteJob: (jid) => api.delete(`/admin/jobs/${jid}`).then(r => r.data.data),

  // Training Management
  /** Get all training programs */
  getAllTrainings: () => api.get("/trainings").then(r => r.data.data),
  
  /** Create new training program */
  createTraining: (d) => api.post("/trainings", d).then(r => r.data.data),
  
  /** Update training program details */
  updateTraining: (tid, d) => api.put(`/trainings/${tid}`, d).then(r => r.data.data),
  
  /** Delete training program */
  deleteTraining: (tid) => api.delete(`/trainings/${tid}`).then(r => r.data.data),
  
  /** Get students enrolled in specific training */
  getTrainingStudents: (tid) => api.get(`/trainings/${tid}/students`).then(r => r.data.data),

  // Contact Inquiry Management
  /** Get all contact form inquiries */
  getAllInquiries: () => api.get("/admin/inquiries").then(r => r.data.data),
  
  /** Get inquiries filtered by status (new, in-progress, resolved) */
  getInquiriesByStatus: (status) => api.get(`/admin/inquiries/status/${status}`).then(r => r.data.data),
  
  /** Update inquiry status and response */
  updateInquiryStatus: (id, status) => api.put(`/admin/inquiries/${id}/status`, null, { params: { status } }).then(r => r.data.data),
  
  /** Delete contact inquiry */
  deleteInquiry: (id) => api.delete(`/admin/inquiries/${id}`).then(r => r.data.data),
};