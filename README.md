# Training and Placement Management System (TPMS)

A comprehensive web application for managing training and placement activities in educational institutions, connecting students, recruiters, and administrators through a unified platform.

## 🚀 Features

### For Students
- Complete profile management with resume upload
- Browse and apply for job opportunities
- Track application status in real-time
- Enroll in training programs
- Interactive dashboard with placement statistics

### For Recruiters
- Post and manage job openings
- Review student applications and profiles
- Download student resumes
- Shortlist and select candidates
- Analytics dashboard for recruitment insights

### For Administrators
- Comprehensive user management (students & recruiters)
- Oversee job postings and applications
- Manage training programs and enrollments
- Handle contact inquiries and support
- System-wide analytics and reporting

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Database**: MySQL 8.0+
- **Security**: JWT Authentication & Authorization
- **Documentation**: Swagger/OpenAPI 3.0
- **Build Tool**: Maven
- **ORM**: Hibernate/JPA

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **UI Components**: Material-UI (MUI)
- **Icons**: React Icons (Feather Icons)
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **State Management**: React Context API

## 📋 Prerequisites

- **Java**: 17 or higher
- **Node.js**: 16 or higher
- **MySQL**: 8.0 or higher
- **Maven**: 3.6 or higher

## ⚡ Quick Start

### 1. Database Setup

Create a MySQL database:
```sql
CREATE DATABASE tpms_db;
```

Update database credentials in `training_placement_backend_tpms/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/tpms_db?useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=your_password
```

### 2. Backend Setup

Navigate to backend directory and start:
```bash
cd training_placement_backend_tpms
mvn clean install
mvn spring-boot:run
```

Or use the provided script:
```bash
start-backend.bat
```

Backend runs on: `http://localhost:8080`

### 3. Frontend Setup

Navigate to frontend directory and start:
```bash
cd training_placement_frontend
npm install
npm run dev
```

Or use the provided script:
```bash
start-frontend.bat
```

Frontend runs on: `http://localhost:5173`

## 📁 Project Structure

```
Training-and-Placement-System-main/
├── training_placement_backend_tpms/     # Spring Boot Backend
│   ├── src/main/java/com/tpms/
│   │   ├── config/                      # Security & Configuration
│   │   ├── controller/                  # REST API Controllers
│   │   ├── dto/                         # Data Transfer Objects
│   │   ├── entity/                      # JPA Entities
│   │   ├── enums/                       # Enumeration Classes
│   │   ├── exception/                   # Exception Handling
│   │   ├── repository/                  # Data Access Layer
│   │   ├── security/                    # JWT & Security
│   │   └── service/                     # Business Logic Layer
│   └── src/main/resources/
│       └── application.properties       # App Configuration
├── training_placement_frontend/         # React Frontend
│   ├── src/
│   │   ├── components/                  # Reusable Components
│   │   ├── context/                     # React Context
│   │   ├── pages/                       # Page Components
│   │   ├── routes/                      # Route Guards
│   │   └── services/                    # API Services
│   └── public/                          # Static Assets
├── uploads/                             # File Upload Directory
├── database_schema.sql                  # Database Schema
├── setup_complete.sql                   # Setup Scripts
├── start-backend.bat                    # Backend Startup
├── start-frontend.bat                   # Frontend Startup
└── README.md                            # This File
```

## 🔐 Authentication & Security

- **JWT-based Authentication**: Stateless token authentication
- **Role-based Access Control**: Admin, Student, Recruiter roles
- **Password Security**: BCrypt encryption with salt
- **API Security**: Protected endpoints with proper authorization
- **File Upload Security**: Validated file types and sizes

## 📊 API Documentation

Access interactive API documentation at:
`http://localhost:8080/swagger-ui.html`

## 🎯 Key Features Implemented

### Real-time Data Integration
- Live dashboard updates from backend
- Real-time application status tracking
- Dynamic job posting management

### File Management
- Secure resume upload/download
- File validation and storage
- Support for PDF, DOC, DOCX formats

### Responsive Design
- Mobile-friendly interface
- Modern UI with Tailwind CSS
- Consistent design patterns

### Advanced Search & Filtering
- Job search with multiple criteria
- Application filtering and sorting
- User management with search

## 🚦 Getting Started Guide

1. **Clone the repository**
2. **Set up MySQL database** using provided schema
3. **Configure application.properties** with your database credentials
4. **Start the backend** using Maven or batch script
5. **Install frontend dependencies** and start development server
6. **Access the application** at `http://localhost:5173`

## 🔧 Configuration

### Backend Configuration
Key configuration files:
- `application.properties`: Database and server configuration
- `SecurityConfig.java`: Security and CORS settings
- `SwaggerConfig.java`: API documentation settings

### Frontend Configuration
- `vite.config.js`: Build and development server configuration
- `tailwind.config.js`: Styling configuration
- `package.json`: Dependencies and scripts

## 📈 Performance Features

- **Lazy Loading**: Route-based code splitting
- **Optimized Queries**: Efficient database operations
- **Caching**: Strategic data caching
- **Responsive Design**: Mobile-optimized interface

## 🧪 Testing

### Backend Testing
```bash
cd training_placement_backend_tpms
mvn test
```

### Frontend Testing
```bash
cd training_placement_frontend
npm test
```

## 🚀 Deployment

### Production Build
Backend:
```bash
mvn clean package
java -jar target/tpms-backend.jar
```

Frontend:
```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation in `TECHNOLOGY_DOCUMENTATION.txt`

## 🎉 Acknowledgments

- Spring Boot community for excellent framework
- React team for the powerful frontend library
- All contributors who helped build this system

---

**Built with ❤️ for educational institutions to streamline their placement processes**