# Resume Builder – Full Stack DevOps & Cloud Project

🚀 Live Demo

Try the application: Open Resume Builder

Backend API: https://resume-builder-backend-xg8v.onrender.com

GitHub Repository: https://github.com/Sugandha53/Resume-_Platform

A full-stack Resume Builder application developed and deployed using modern DevOps tools, containerization, CI automation, and cloud infrastructure.

A full-stack Resume Builder application developed and deployed using modern DevOps tools, containerization, CI automation, and cloud infrastructure.

## 1. Project Overview

The Resume Builder application allows users to register, log in, create resumes, edit existing resumes, delete resumes, and download resumes as PDF files.

The project demonstrates the integration of frontend and backend development with DevOps practices and cloud deployment.

## 2. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT |
| Containerization | Docker |
| Container Orchestration | Docker Compose |
| CI Automation | GitHub Actions |
| Container Registry | Docker Hub |
| Frontend Cloud Hosting | Vercel |
| Backend Cloud Hosting | Render |
| Cloud Database | MongoDB Atlas |
| Version Control | Git, GitHub |

## 3. Project Architecture

The application follows a three-tier architecture:

- **Presentation Layer:** React.js frontend.
- **Application Layer:** Node.js and Express.js backend API.
- **Database Layer:** MongoDB Atlas.

### Application Workflow

1. Users access the frontend through the Vercel production URL.
2. The frontend sends API requests to the backend hosted on Render.
3. The backend processes authentication and resume operations.
4. MongoDB Atlas stores user and resume information.
5. JWT is used for authenticated requests.

## 4. DevOps Implementation

### Docker – Containerization
- Created Dockerfiles for frontend and backend.
- Built Docker images for both application services.
- Used containers to maintain consistent application environments.

### Docker Compose
- Configured frontend and backend services using Docker Compose.
- Used published Docker Hub images.
- Configured service communication and application settings.

### GitHub Actions – CI Pipeline
- Created a GitHub Actions workflow.
- Automated CI tasks through repository events.
- Configured Docker image publishing to Docker Hub.

### Docker Hub – Image Registry

Published application images:

- Backend: `sugan90/resume-backend:latest`
- Frontend: `sugan90/resume-frontend:latest`

## 5. Cloud Infrastructure and Deployment

The application uses cloud platforms to host its frontend, backend, and database.

### Cloud Services

| Cloud Platform | Purpose |
|---|---|
| Vercel | Frontend hosting and production deployment |
| Render | Backend API hosting |
| MongoDB Atlas | Managed cloud database |

### Cloud Deployment Workflow

1. Source code is maintained in GitHub.
2. The frontend application is deployed on Vercel.
3. The backend API is deployed on Render.
4. MongoDB Atlas provides cloud database services.
5. Environment variables are configured for application connectivity and secret management.
6. The frontend communicates with the backend through HTTPS.
7. The backend connects to MongoDB Atlas to store and retrieve application data.

### Cloud Concepts Practiced

- Cloud application hosting.
- Frontend and backend deployment.
- Managed database services.
- Environment variable configuration.
- HTTPS-based API communication.
- Cloud service integration.
- Production deployment and troubleshooting.

## 6. Application Features

- User registration and login.
- JWT-based authentication.
- Create and manage resumes.
- View, edit, and delete resumes.
- Download resumes as PDF.
- MongoDB database integration.

## 7. Live Application

**Frontend:**

https://resume-platform-beryl.vercel.app

**Backend API:**

https://resume-builder-backend-xg8v.onrender.com

## 8. GitHub Repository

https://github.com/Sugandha53/Resume-_Platform

## 9. Project Structure

```text
Resume-_Platform/
│
├── .github/
│   └── workflows/
│
├── backend/
│   ├── Dockerfile
│   └── server.js
│
├── resume-frontend/
│   ├── Dockerfile
│   └── src/
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 10. Future Improvements

- Forgot password and password reset functionality.
- Automated cloud deployment through CI/CD.
- Application monitoring and logging.
- Additional resume templates.
- Improved security and performance.

## 11. Important Notes

- The project uses free-tier cloud hosting services.
- Free-tier services may experience cold starts or availability limitations.
- Sensitive credentials and environment files should never be committed to GitHub.
- Docker Compose supports local application deployment.
- Production deployment is hosted separately using Vercel, Render, and MongoDB Atlas.

---

**Project Focus:** Full Stack Development | DevOps | Docker | CI Automation | Cloud Infrastructure | Cloud Deployment
