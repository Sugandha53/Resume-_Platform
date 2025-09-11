# Resume Platform

## Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Setup Instructions](#setup-instructions)
5. [Demo Login](#demo-login)
6. [Folder Structure](#folder-structure)
7. [API Endpoints](#api-endpoints)
8. [Future Improvements](#future-improvements)
9. [Live Demo](#live-demo)

---

## Project Overview
This project is a **Resume Platform** that allows users to create, edit, manage, and download resumes as PDFs. Users can save multiple versions of resumes, and the dashboard allows editing, deletion, and PDF downloads.

---

## Features (MVP)
1. Secure Login/Signup with email and password  
2. Resume Builder Form (personal details, education, experience, skills)  
3. Save multiple resume versions  
4. Dashboard to view, edit, and manage resumes  
5. Download resume as PDF  

---

## Tech Stack

| Layer           | Technology                        |
|-----------------|----------------------------------|
| Frontend        | React.js                          |
| Styling         | Inline CSS (optional: TailwindCSS/Material-UI) |
| Backend         | Node.js + Express                 |
| Database        | MongoDB                           |
| Authentication  | JWT (JSON Web Tokens)             |
| PDF Generation  | jsPDF                             |

**Why this stack?**  
- React.js allows building responsive and dynamic frontend forms.  
- Node.js + Express provides a simple and scalable backend.  
- MongoDB is a flexible document-based database.  
- JWT ensures secure token-based authentication.  
- jsPDF allows generating downloadable PDFs on the client-side.

---

## Setup Instructions

### Prerequisites
- Node.js installed (v16 or higher)  
- npm (comes with Node.js)  
- MongoDB installed or a MongoDB Atlas account  

### Backend Setup
```bash
cd backend
npm install
# Create .env file or copy .env.example
# Add the following:
MONGO_URI=my_mongodb_connection_string
JWT_SECRET=my_secret_key
npx nodemon server.js
```
Backend will run at: `http://localhost:5000`

### Frontend Setup
```bash
cd ../resume-frontend
npm install
npm start
```
Frontend will run at: `http://localhost:3000`

---

## Demo Login
- **Email:** hire-me@anshumat.org  
- **Password:** HireMe@2025!  

This user allows reviewers to log in and test the application without creating a new account.

---


## Folder Structure
```
resume-platform/
├─ resume-frontend/
│  ├─ src/
│  │  ├─ pages/        # Login, Signup, Dashboard, Create/Edit Resume
│  │  ├─ context/      # AuthContext (if used)
│  │  └─ App.js
│  ├─ package.json
│  └─ .gitignore
├─ backend/
│  ├─ models/          # Mongoose models (User, Resume)
│  ├─ routes/          # API routes
│  ├─ controllers/     # Request handlers
│  ├─ middleware/      # Auth middleware
│  ├─ server.js        # Entry point
│  ├─ package.json
│  └─ .env.example     # Sample env file
└─ README.md
```

---

## API Endpoints (Sample)
```
Method      Endpoint          Description
-----------------------------------------------------
POST        /auth/signup     Register new user
POST        /auth/login      Login & return token
GET         /resume          Get all resumes (user-specific)
POST        /resume          Create new resume
PUT         /resume/:id      Update resume
DELETE      /resume/:id      Delete resume
```

---
## Future Improvements
- Add multiple PDF templates
- Rich text editing for resume sections
- Upload profile picture
- Shareable public resume link
- Enhance styling with TailwindCSS or Material-UI

---



