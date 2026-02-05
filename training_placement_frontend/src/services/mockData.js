// DEPRECATED: Mock Database Tables - Use API instead
// This file is kept for reference only

// Students Table
export const students = [
  {
    id: 1,
    full_name: "Rahul Sharma",
    email: "student@demo.com",
    password: "password",
    phone: "+91 9876543210",
    gender: "MALE",
    enrollment_no: "KIT2021CSE045",
    department: "CSE",
    passing_year: 2025,
    created_at: "2021-08-15T10:30:00Z"
  },
  {
    id: 2,
    full_name: "Priya Patel",
    email: "priya.patel@kit.edu",
    password: "hashed_password_456",
    phone: "+91 9876543211",
    gender: "FEMALE",
    enrollment_no: "KIT2021IT032",
    department: "IT",
    passing_year: 2025,
    created_at: "2021-08-15T11:00:00Z"
  },
  {
    id: 3,
    full_name: "Amit Kumar",
    email: "amit.kumar@kit.edu",
    password: "hashed_password_789",
    phone: "+91 9876543212",
    gender: "MALE",
    enrollment_no: "KIT2021ECE018",
    department: "ECE",
    passing_year: 2025,
    created_at: "2021-08-15T12:00:00Z"
  }
];

// Student Details Table
export const studentDetails = [
  {
    id: 1,
    dob: "2003-05-15",
    age: 21,
    address_line1: "123 MG Road",
    address_line2: "Near City Mall",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411001",
    nationality: "Indian",
    profile_photo: "https://example.com/photos/rahul.jpg",
    linkedin_url: "https://linkedin.com/in/rahulsharma",
    github_url: "https://github.com/rahulsharma",
    portfolio_url: "https://rahulsharma.dev",
    education_json: [
      {
        level: "BTECH",
        institute: "KIT College",
        startYear: 2021,
        endYear: 2025,
        percentage: 78.5
      },
      {
        level: "HSC",
        institute: "ABC Junior College",
        startYear: 2019,
        endYear: 2021,
        percentage: 85.2
      }
    ],
    experience_json: [
      {
        role: "Software Development Intern",
        company: "TechCorp Solutions",
        startDate: "2023-05-01",
        endDate: "2023-08-01",
        description: "Worked on React frontend and Node.js backend development"
      }
    ],
    skills_json: ["Java", "React", "Spring Boot", "MySQL", "JavaScript", "Python"],
    projects_json: [
      {
        title: "E-commerce Website",
        description: "Full-stack e-commerce platform with payment integration",
        technologies: "React, Node.js, MongoDB, Stripe",
        link: "https://github.com/rahulsharma/ecommerce"
      },
      {
        title: "Task Management App",
        description: "Real-time task management application",
        technologies: "React, Firebase, Material-UI",
        link: "https://github.com/rahulsharma/taskmanager"
      }
    ],
    resume_links_json: [
      {
        fileName: "Rahul_Sharma_Resume.pdf",
        url: "https://drive.google.com/file/d/1234567890/view"
      }
    ],
    resume_updated_at: "2024-01-15T10:30:00Z",
    career_interests: "Full Stack Development, Cloud Computing, AI/ML",
    preferred_job_location: "Pune, Mumbai, Bangalore",
    placement_status: "ELIGIBLE",
    created_at: "2021-08-15T10:30:00Z",
    updated_at: "2024-01-15T10:30:00Z"
  },
  {
    id: 2,
    dob: "2003-03-22",
    age: 21,
    address_line1: "456 FC Road",
    address_line2: "Shivaji Nagar",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411005",
    nationality: "Indian",
    profile_photo: "https://example.com/photos/priya.jpg",
    linkedin_url: "https://linkedin.com/in/priyapatel",
    github_url: "https://github.com/priyapatel",
    portfolio_url: "https://priyapatel.dev",
    education_json: [
      {
        level: "BTECH",
        institute: "KIT College",
        startYear: 2021,
        endYear: 2025,
        percentage: 82.1
      }
    ],
    experience_json: [
      {
        role: "Frontend Developer Intern",
        company: "WebSolutions Ltd",
        startDate: "2023-06-01",
        endDate: "2023-09-01",
        description: "Developed responsive web applications using React and TypeScript"
      }
    ],
    skills_json: ["JavaScript", "React", "TypeScript", "CSS", "HTML", "Node.js"],
    projects_json: [
      {
        title: "Social Media Dashboard",
        description: "Analytics dashboard for social media management",
        technologies: "React, Chart.js, REST APIs",
        link: "https://github.com/priyapatel/social-dashboard"
      }
    ],
    resume_links_json: [
      {
        fileName: "Priya_Patel_Resume.pdf",
        url: "https://drive.google.com/file/d/0987654321/view"
      }
    ],
    resume_updated_at: "2024-01-10T14:20:00Z",
    career_interests: "Frontend Development, UI/UX Design, Mobile App Development",
    preferred_job_location: "Pune, Mumbai, Hyderabad",
    placement_status: "SHORTLISTED",
    created_at: "2021-08-15T11:00:00Z",
    updated_at: "2024-01-10T14:20:00Z"
  }
];

// Companies Table
export const companies = [
  {
    id: 1,
    name: "TechCorp Solutions",
    email: "recruiter@demo.com",
    password: "password",
    phone: "+91 20 12345678",
    website: "https://techcorp.com",
    address: "Tech Park, Hinjewadi, Pune, Maharashtra 411057",
    created_at: "2023-01-15T09:00:00Z"
  },
  {
    id: 2,
    name: "InnovateSoft Pvt Ltd",
    email: "careers@innovatesoft.com",
    phone: "+91 80 87654321",
    website: "https://innovatesoft.com",
    address: "Electronic City, Bangalore, Karnataka 560100",
    created_at: "2023-02-20T10:30:00Z"
  },
  {
    id: 3,
    name: "DataDriven Analytics",
    email: "jobs@datadriven.com",
    phone: "+91 22 11223344",
    website: "https://datadriven.com",
    address: "Bandra Kurla Complex, Mumbai, Maharashtra 400051",
    created_at: "2023-03-10T11:15:00Z"
  }
];

// Jobs Table
export const jobs = [
  {
    id: 1,
    company_id: 1,
    title: "Software Developer - Full Stack",
    description: "We are looking for a passionate Full Stack Developer to join our dynamic team. You will be responsible for developing and maintaining web applications using modern technologies.",
    location: "Pune, Maharashtra",
    salary: "₹6,00,000 - ₹8,00,000 per annum",
    skills_required: ["Java", "Spring Boot", "React", "MySQL", "REST APIs"],
    min_percentage: 70.0,
    max_backlogs: 2,
    deadline: "2024-03-15T23:59:59Z",
    created_at: "2024-01-20T10:00:00Z"
  },
  {
    id: 2,
    company_id: 2,
    title: "Frontend Developer",
    description: "Join our frontend team to create amazing user experiences. Work with React, TypeScript, and modern CSS frameworks.",
    location: "Bangalore, Karnataka",
    salary: "₹5,50,000 - ₹7,50,000 per annum",
    skills_required: ["React", "TypeScript", "CSS", "JavaScript", "HTML"],
    min_percentage: 65.0,
    max_backlogs: 1,
    deadline: "2024-03-20T23:59:59Z",
    created_at: "2024-01-25T14:30:00Z"
  },
  {
    id: 3,
    company_id: 3,
    title: "Data Analyst",
    description: "Analyze large datasets to derive business insights. Work with Python, SQL, and data visualization tools.",
    location: "Mumbai, Maharashtra",
    salary: "₹5,00,000 - ₹7,00,000 per annum",
    skills_required: ["Python", "SQL", "Tableau", "Excel", "Statistics"],
    min_percentage: 75.0,
    max_backlogs: 0,
    deadline: "2024-03-25T23:59:59Z",
    created_at: "2024-02-01T09:45:00Z"
  },
  {
    id: 4,
    company_id: 1,
    title: "Backend Developer - Java",
    description: "Develop robust backend systems using Java and Spring framework. Experience with microservices preferred.",
    location: "Pune, Maharashtra",
    salary: "₹7,00,000 - ₹9,00,000 per annum",
    skills_required: ["Java", "Spring Boot", "Microservices", "MySQL", "Docker"],
    min_percentage: 72.0,
    max_backlogs: 1,
    deadline: "2024-04-01T23:59:59Z",
    created_at: "2024-02-05T11:20:00Z"
  }
];

// Applications Table
export const applications = [
  {
    id: 1,
    student_id: 1,
    job_id: 1,
    status: "SHORTLISTED",
    applied_at: "2024-01-22T15:30:00Z"
  },
  {
    id: 2,
    student_id: 1,
    job_id: 4,
    status: "INTERVIEWING",
    applied_at: "2024-02-06T10:15:00Z"
  },
  {
    id: 3,
    student_id: 2,
    job_id: 2,
    status: "SELECTED",
    applied_at: "2024-01-26T09:45:00Z"
  },
  {
    id: 4,
    student_id: 2,
    job_id: 1,
    status: "REJECTED",
    applied_at: "2024-01-23T14:20:00Z"
  },
  {
    id: 5,
    student_id: 3,
    job_id: 3,
    status: "REGISTERED",
    applied_at: "2024-02-02T16:00:00Z"
  }
];

// Admins Table
export const admins = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    email: "admin@demo.com",
    password: "password",
    phone: "+91 20 98765432"
  },
  {
    id: 2,
    name: "Prof. Sunita Mehta",
    email: "placement@kit.edu",
    password: "hashed_admin_password_456",
    phone: "+91 20 98765433"
  }
];

// Enums
export const ENUMS = {
  GENDER: ["MALE", "FEMALE", "OTHER"],
  DEPARTMENT: ["CSE", "IT", "ECE", "MECH", "CIVIL", "ELECTRICAL", "OTHER"],
  PLACEMENT_STATUS: ["REGISTERED", "ELIGIBLE", "SHORTLISTED", "INTERVIEWING", "SELECTED", "REJECTED"],
  APPLICATION_STATUS: ["REGISTERED", "SHORTLISTED", "INTERVIEWING", "SELECTED", "REJECTED"]
};

// Helper Functions
export const getStudentById = (id) => students.find(student => student.id === id);
export const getStudentDetailById = (id) => studentDetails.find(detail => detail.id === id);
export const getCompanyById = (id) => companies.find(company => company.id === id);
export const getJobById = (id) => jobs.find(job => job.id === id);
export const getApplicationsByStudentId = (studentId) => applications.filter(app => app.student_id === studentId);
export const getApplicationsByJobId = (jobId) => applications.filter(app => app.job_id === jobId);
export const getJobsByCompanyId = (companyId) => jobs.filter(job => job.company_id === companyId);

// Statistics Functions
export const getPlacementStats = () => {
  const totalStudents = students.length;
  const placedStudents = applications.filter(app => app.status === "SELECTED").length;
  const activeJobs = jobs.filter(job => new Date(job.deadline) > new Date()).length;
  const totalCompanies = companies.length;
  
  return {
    totalStudents,
    placedStudents,
    activeJobs,
    totalCompanies,
    placementPercentage: ((placedStudents / totalStudents) * 100).toFixed(1)
  };
};

export const getDepartmentWiseStats = () => {
  const deptStats = {};
  ENUMS.DEPARTMENT.forEach(dept => {
    const deptStudents = students.filter(s => s.department === dept);
    const deptPlaced = deptStudents.filter(s => 
      applications.some(app => app.student_id === s.id && app.status === "SELECTED")
    );
    deptStats[dept] = {
      total: deptStudents.length,
      placed: deptPlaced.length,
      percentage: deptStudents.length > 0 ? ((deptPlaced.length / deptStudents.length) * 100).toFixed(1) : 0
    };
  });
  return deptStats;
};

// Training Table
export const trainings = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description: "Complete training on React, Node.js, and MongoDB",
    instructor: "Prof. Amit Sharma",
    duration: "3 months",
    start_date: "2024-03-01",
    end_date: "2024-05-31",
    max_participants: 30,
    enrolled_count: 25,
    status: "ACTIVE",
    created_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    title: "Data Science & Analytics",
    description: "Python, Machine Learning, and Data Visualization",
    instructor: "Dr. Priya Patel",
    duration: "4 months",
    start_date: "2024-04-01",
    end_date: "2024-07-31",
    max_participants: 25,
    enrolled_count: 18,
    status: "UPCOMING",
    created_at: "2024-02-01T09:30:00Z"
  },
  {
    id: 3,
    title: "Cloud Computing with AWS",
    description: "AWS services, deployment, and cloud architecture",
    instructor: "Mr. Rahul Kumar",
    duration: "2 months",
    start_date: "2024-02-15",
    end_date: "2024-04-15",
    max_participants: 20,
    enrolled_count: 20,
    status: "ONGOING",
    created_at: "2024-01-20T14:00:00Z"
  }
];