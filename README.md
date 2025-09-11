----------------------------------------------------------------------Resume Platform--------------------------------------------------------------------------------------------------------------------------------

Table of Contents
   1 Project Overview
   2 Features
   3 Tech Stack
   4 Setup Instructions
   5 Demo Login
   6 Folder Structure
   7 API Endpoints
   8 Future Improvements

---------------------------------------------------------------------- Project Overview-----------------------------------------------------------------------------------------------------------------------------
This project is a Resume Platform that allows users to create, edit, manage, and download resumes as PDFs. Users can save multiple versions of resumes, and the dashboard allows editing, deletion, and PDF downloads.

---------------------------------------------------------------------------Features---------------------------------------------------------------------------------------------------
MVP (Must-Have)
   1 Secure Login/Signup with email and password
   2 Resume Builder Form (personal details, education, experience, skills)
   3 Save multiple resume versions
   4 Dashboard to view, edit, and manage resumes
   5 Download resume as PDF

------------------------------------------------------------------------------Tech Stack---------------------------------------------------------------------------------------------
Layer	                                      Technology
Frontend	                                   React.js
Styling	                                     Inline CSS (optional: TailwindCSS/Material-UI)
Backend	                                     Node.js + Express
Database                                     MongoDB
Authentication	                             JWT (JSON Web Tokens)
PDF Generation	                             jsPDF

  Why this stack?
           1 React.js allows building responsive and dynamic frontend forms.
           2 Node.js + Express provides a simple and scalable backend.
           3 MongoDB is a flexible document-based database, ideal for storing multiple resume versions.
           4 JWT ensures secure token-based authentication.
           5 jsPDF allows generating downloadable PDFs directly on the client-side.

------------------------------------------------------------------------------Setup Instructions--------------------------------------------------------------------------------------
Prerequisites
        1 Node.js installed (v16 or higher)
        2 npm (comes with Node.js)
        3 MongoDB installed or a MongoDB Atlas account
Backend Setup:-
  1 Navigate to backend folder:
            = cd backend
             
  2 Install dependencies:
            = npm install

  3 Create a .env file in /backend (or copy .env.example) with the following content:
            =MONGO_URI=my_mongodb_connection_string
             JWT_SECRET=my_secret_key


  4 Start the backend server:
           =npx nodemon server.js

  Backend will run at http://localhost:5000

Frontend Setup:-
  1 Navigate to frontend folder:
           =cd frontend

  2 Install dependencies:
          =npm install

  3 Start the frontend:
          =npm start

 Frontend will run at http://localhost:3000

---------------------------------------------------------------------------------Demo Login------------------------------------------------------------------------------------------

For evaluation, the following demo user is available:

   Email: hire-me@anshumat.org
   Password: HireMe@2025!

  This user allows reviewers to log in and test the application without creating a new account.

-------------------------------------------------------------------------------------------Folder Structure--------------------------------------------------------------------------
resume-platform/
│
├─ frontend/           
│  ├─ src/
│  │  ├─ pages/        # Login, Signup, Dashboard, Create/Edit Resume
│  │  ├─ context/      # AuthContext (if used)
│  │  └─ App.js
│  ├─ package.json
│  └─ .gitignore
│
├─ backend/            
│  ├─ models/          # Mongoose models (User, Resume)
│  ├─ routes/          # API routes
│  ├─ controllers/     # Request handlers
│  ├─ middleware/      # Auth middleware
│  ├─ server.js        # Entry point
│  ├─ package.json
│  └─ .env.example     # Sample env file
│
└─ README.md           

---------------------------------------------------------------------------API Endpoints (Sample)-------------------------------------------------------------------------------------
Method	                      Endpoint	                                 Description

POST	                        /auth/signup	                              Register new user
POST	                        /auth/login	                                Login & return token
GET                          	/resume	                                    Get all resumes (user-specific)
POST	                        /resume	                                    Create new resume
PUT	                          /resume/:id                               	Update resume
DELETE	                      /resume/:id                                	Delete resume

--------------------------------------------------------------------------Future Improvements--------------------------------------------------------------------------------------------

Add multiple PDF templates
Rich text editing for resume sections
Upload profile picture
Shareable public resume link
Enhance styling with TailwindCSS or Material UI





