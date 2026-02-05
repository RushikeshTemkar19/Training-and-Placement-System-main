-- Training & Placement Management System Database Schema

-- Base Entity (inherited by all major tables)
CREATE TABLE base_entity (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Users table (Central Authentication + Role Management)
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    role ENUM('STUDENT', 'RECRUITER', 'ADMIN') NOT NULL,
    status ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE',
    FOREIGN KEY (id) REFERENCES base_entity(id) ON DELETE CASCADE
);

-- Student Details table (1:1 with users)
CREATE TABLE student_details (
    id BIGINT PRIMARY KEY,
    gender ENUM('MALE', 'FEMALE', 'OTHER'),
    dob DATE,
    age INT,
    department ENUM('CSE', 'IT', 'ECE', 'MECH', 'CIVIL', 'ELECTRICAL', 'OTHER'),
    enrollment_no VARCHAR(50) UNIQUE,
    passing_year YEAR,
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    nationality VARCHAR(50),
    linkedin_url VARCHAR(500),
    github_url VARCHAR(500),
    portfolio_url VARCHAR(500),
    profile_photo VARCHAR(500),
    education_json JSON,
    experience_json JSON,
    skills_json JSON,
    projects_json JSON,
    resume_links_json JSON,
    career_interests TEXT,
    preferred_job_location VARCHAR(255),
    placement_status ENUM('REGISTERED', 'ELIGIBLE', 'SHORTLISTED', 'INTERVIEWING', 'SELECTED', 'REJECTED') DEFAULT 'REGISTERED',
    profile_completed BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
);

-- Recruiter Details table (1:1 with users)
CREATE TABLE recruiter_details (
    id BIGINT PRIMARY KEY,
    company_name VARCHAR(150),
    designation VARCHAR(100),
    official_email VARCHAR(150),
    official_phone VARCHAR(15),
    company_website VARCHAR(200),
    company_address VARCHAR(250),
    profile_completed BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
);

-- Admin Details table (1:1 with users)
CREATE TABLE admin_details (
    id BIGINT PRIMARY KEY,
    position VARCHAR(100),
    office_contact VARCHAR(15),
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
);

-- Companies table
CREATE TABLE companies (
    id BIGINT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    website VARCHAR(200),
    email VARCHAR(150),
    phone VARCHAR(15),
    address VARCHAR(250),
    industry_type VARCHAR(100),
    FOREIGN KEY (id) REFERENCES base_entity(id) ON DELETE CASCADE
);

-- Jobs table
CREATE TABLE jobs (
    id BIGINT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    posted_by BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    location VARCHAR(100),
    salary VARCHAR(50),
    skills_required JSON,
    min_percentage DECIMAL(5,2),
    max_backlogs INT,
    deadline DATE,
    status ENUM('OPEN', 'CLOSED') DEFAULT 'OPEN',
    FOREIGN KEY (id) REFERENCES base_entity(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (posted_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Applications table
CREATE TABLE applications (
    id BIGINT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,
    status ENUM('APPLIED', 'SHORTLISTED', 'SELECTED', 'REJECTED') DEFAULT 'APPLIED',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id) REFERENCES base_entity(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    UNIQUE KEY unique_application (student_id, job_id)
);

-- Trainings table
CREATE TABLE trainings (
    id BIGINT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    instructor VARCHAR(100),
    duration VARCHAR(50),
    start_date DATE,
    end_date DATE,
    max_participants INT,
    enrolled_count INT DEFAULT 0,
    status ENUM('UPCOMING', 'ACTIVE', 'ONGOING', 'COMPLETED') DEFAULT 'UPCOMING',
    FOREIGN KEY (id) REFERENCES base_entity(id) ON DELETE CASCADE
);

-- Training Enrollments table
CREATE TABLE training_enrollments (
    id BIGINT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    training_id BIGINT NOT NULL,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id) REFERENCES base_entity(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (training_id) REFERENCES trainings(id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (student_id, training_id)
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_student_enrollment ON student_details(enrollment_no);
CREATE INDEX idx_jobs_company ON jobs(company_id);
CREATE INDEX idx_jobs_posted_by ON jobs(posted_by);
CREATE INDEX idx_applications_student ON applications(student_id);
CREATE INDEX idx_applications_job ON applications(job_id);
CREATE INDEX idx_training_enrollments_student ON training_enrollments(student_id);
CREATE INDEX idx_training_enrollments_training ON training_enrollments(training_id);