# Quiz Frontend (React)

This frontend is a component-based React app for your Spring Boot quiz backend.

## Features

- Register with role `USER` or `ADMIN`
- Login and store JWT in browser localStorage
- Create quiz by category, question count, and title
- Load quiz questions by quiz id
- Submit answers and view score

## Component Structure

- `src/components/auth`
	- `AuthPanel.jsx`
	- `RegisterForm.jsx`
	- `LoginForm.jsx`
- `src/components/quiz`
	- `QuizDashboard.jsx`
	- `CreateQuizForm.jsx`
	- `QuizAttempt.jsx`
- `src/components/common`
	- `Notice.jsx`
- `src/api/quizApi.js` for backend calls
- `src/utils/jwt.js` for JWT payload decoding

## Backend Endpoints Used

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /quiz/create`
- `GET /quiz/get/{id}`
- `POST /quiz/submit/{id}`

## Run

```bash
cd frontend
npm install
npm run dev
```

Vite proxy is configured in `vite.config.js` to forward `/api`, `/quiz`, and `/questions` to `http://localhost:8080`.

## Build

```bash
cd frontend
npm run build
```

## Optional Env Override

If you want to bypass Vite proxy and call a backend directly, set:

```bash
VITE_API_BASE=http://localhost:8080
```
