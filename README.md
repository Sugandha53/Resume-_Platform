# Resume Builder – Full Stack DevOps Project

A full-stack Resume Builder application deployed using modern DevOps tools and cloud platforms.

## Project Overview

The application allows users to register, log in, create resumes, edit existing resumes, delete resumes, and download resumes as PDF files.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT |
| Containerization | Docker, Docker Compose |
| CI Pipeline | GitHub Actions |
| Container Registry | Docker Hub |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## Architecture

1. Users access the frontend through Vercel.
2. The frontend communicates with the backend API hosted on Render.
3. The backend handles authentication and resume operations.
4. MongoDB Atlas stores user and resume data.
5. Docker packages the frontend and backend into containers.
6. GitHub Actions automates CI tasks and Docker image publishing.

## DevOps Implementation

### 1. Docker
- Created Dockerfiles for frontend and backend.
- Containerized the application services.

### 2. Docker Compose
- Configured services using Docker Compose.
- Used published Docker Hub images.

### 3. GitHub Actions
- Configured a CI workflow.
- Automated Docker image publishing.

### 4. Docker Hub
- Published frontend and backend Docker images.

### 5. Cloud Deployment
- Deployed frontend using Vercel.
- Deployed backend using Render.
- Connected the backend to MongoDB Atlas.

## Application Features

- User registration and login.
- JWT-based authentication.
- Create, view, edit, and delete resumes.
- Download resumes as PDF.
- Persistent database storage.

## Live Application

**Frontend:** https://resume-platform-beryl.vercel.app

**Backend API:** https://resume-builder-backend-xg8v.onrender.com

## GitHub Repository

https://github.com/Sugandha53/Resume-_Platform

## Docker Hub Images

- Backend: `sugan90/resume-backend:latest`
- Frontend: `sugan90/resume-frontend:latest`

## Future Improvements

- Password reset functionality.
- Automated deployment pipeline.
- Improved application security and monitoring.
- Additional resume templates.

## Important Note

This project uses free-tier hosting services. Availability and response time may vary depending on free-tier limitations.
