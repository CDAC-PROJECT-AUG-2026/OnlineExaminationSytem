# ExamPortal — Online Examination System (Frontend)

A beginner-friendly React + Vite frontend based on the supplied Online Examination System presentation.

## Features
- Shared signup and login with Student, Teacher/Examiner and Admin roles
- Separate dashboards and role-protected routes
- Student exam list, instructions, consent, pre-check, timed exam, question palette and result
- Teacher question bank, create/publish exams, results and proctoring overview
- Admin user management, delete/disable controls, exam management and audit overview
- Responsive Bootstrap 5 interface with minimal custom CSS
- Demo data persisted in browser `localStorage`

## Requirements
- Node.js LTS (18.18+ or 20+ recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Demo accounts
The app seeds these accounts on first run:
| Role | Email | Password |
|---|---|---|
| Admin | admin@examportal.com | Admin@123 |
| Teacher | teacher@examportal.com | Teacher@123 |
| Student | student@examportal.com | Student@123 |

You can also create a Student account from Sign Up. For this frontend demo, signup intentionally creates Student accounts only. Admin creates/maintains teacher accounts in the demo.

## Important frontend-only limitation
This project is a UI prototype. `localStorage` is not a secure database or authentication system. Do not use it for real exams or real personal data. Passwords in this demo are not securely handled. The camera check only requests browser permission; face detection/AI proctoring is not implemented. Tab/fullscreen/key events can be demonstrated in the browser but cannot be enforced securely by frontend code.

## Build
```bash
npm run build
npm run preview
```

## Documentation
See `DOCUMENTATION.md` for the step-by-step component guide, feature-wise Git commit plan, and SQL Server backend integration steps (without backend code).