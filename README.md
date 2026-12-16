# Resume Builder — Full Stack + DevOps Starter

A local-first development project with:
- React + Vite frontend
- Node.js + Express API
- MongoDB + Mongoose
- JWT signup/login
- Resume create, list, edit, delete
- Browser-side PDF download
- Docker Compose for local deployment
- GitHub Actions CI workflow

## 1. Requirements
- Node.js 20+ (Node 22.5 works with the pinned Vite 6 toolchain)
- npm
- Docker Desktop (optional; for MongoDB/Docker workflow)

## 2. Configure backend
```bash
cd backend
copy .env.example .env
```
On macOS/Linux use `cp .env.example .env`.
Edit `.env` and set a strong private `JWT_SECRET`.
For local MongoDB installed on your computer, use:
`MONGO_URI=mongodb://127.0.0.1:27017/resume_builder`

Or use Docker Compose from the project root (see below).

## 3. Run MongoDB with Docker
From the project root:
```bash
docker compose up -d mongo
```

## 4. Run backend
```bash
cd backend
npm install
npm run dev
```
API runs at http://localhost:5000

## 5. Run frontend
Open a second terminal:
```bash
cd resume-frontend
copy .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## 6. Run the full stack with Docker
Create `backend/.env` from `backend/.env.example` first, and set `JWT_SECRET`.
Then from the project root:
```bash
docker compose up --build
```
Frontend: http://localhost:5173
Backend: http://localhost:5000

## API overview
- `POST /auth/signup`
- `POST /auth/login`
- `GET /auth/profile`
- `GET /resume`
- `POST /resume`
- `GET /resume/:id`
- `PUT /resume/:id`
- `DELETE /resume/:id`
- `GET /health`

All `/resume` endpoints require `Authorization: Bearer <token>`.

## Security notes
- Never commit `.env`, MongoDB credentials, JWT secrets, cloud credentials, or SSH keys.
- Use GitHub Actions secrets for any future deployment credentials.
- This starter does not create AWS resources or deploy to AWS.
- Local Docker/MongoDB use is for development; production needs HTTPS, secure secret management, backups, and appropriate database access controls.
- The PDF is generated in the user's browser and is not uploaded to the server.

## Suggested next milestones
1. Run locally and test signup/login + CRUD.
2. Build frontend and backend Docker images.
3. Add CI checks.
4. Only after reviewing AWS costs, plan a deployment. Do not create paid resources without checking pricing and free-tier eligibility.
