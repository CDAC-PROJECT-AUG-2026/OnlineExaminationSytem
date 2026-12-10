# ExamPortal — Step-by-Step Development Documentation

This document explains how the frontend is organized, how to create each component, how to test each feature, and how to commit the work feature by feature.

## 1. Understand the project before coding

The presentation defines three roles:

- **Student:** view available exams, read instructions, attempt an exam, submit answers and view results.
- **Examiner/Teacher:** create questions, maintain the question bank, create/publish exams, view submissions and analyze results.
- **Admin:** manage users, manage exams, monitor the system and view reports/audit activity.

The presentation also includes a secure exam flow: consent, browser/device pre-check, camera/microphone permission, fullscreen, exam timer, warning events, proctoring overview, audit log and network recovery. The frontend includes demonstrable UI for these areas. Actual AI face recognition, tamper-resistant audit records, secure auto-submit and reliable cross-device answer synchronization need backend/services and are not claimed as implemented.

## 2. Install the tools

1. Install Node.js LTS from the official Node.js website.
2. Open Command Prompt or the VS Code terminal.
3. Check versions:
   ```bash
   node -v
   npm -v
   ```
4. Extract the project ZIP.
5. Open the extracted `online-examination-frontend` folder in VS Code.
6. Open the terminal in that folder.
7. Install dependencies:
   ```bash
   npm install
   ```
8. Start the development server:
   ```bash
   npm run dev
   ```
9. Open the URL printed by Vite, normally `http://localhost:5173`.

## 3. Understand the folder structure

```text
online-examination-frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── AppLayout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── Topbar.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── data/
│   │   └── seedData.js
│   ├── pages/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── examiner/
│   │   └── student/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── DOCUMENTATION.md
├── index.html
├── package.json
└── vite.config.js
```

### What each important file does

- `main.jsx`: React entry point. It imports Bootstrap and the application stylesheet, then mounts the app.
- `App.jsx`: declares URL routes and connects each URL to a page component.
- `context/AppContext.jsx`: shared frontend state for current user, users, questions and exams. It saves demo data to localStorage.
- `data/seedData.js`: initial demo users, questions and exams.
- `components/`: reusable UI pieces used by more than one page.
- `pages/auth/`: landing, signup and login pages.
- `pages/student/`: student pages.
- `pages/examiner/`: teacher/examiner pages.
- `pages/admin/`: admin pages.
- `styles.css`: only small project-specific styling. Bootstrap handles most layout and responsive behavior.

## 4. React concepts used in this project

### Component
A component is a JavaScript function that returns JSX. Example:
```jsx
function Welcome() {
  return <h1>Welcome to ExamPortal</h1>;
}
export default Welcome;
```
Use one component per page or reusable UI element. Component names start with a capital letter.

### JSX
JSX lets you write HTML-like markup inside JavaScript. Use `className` instead of `class`, and close every element.

### Props
Props pass data from a parent component to a child:
```jsx
function StatCard({ title, value }) {
  return <div className="card"><div className="card-body">
    <p>{title}</p><h3>{value}</h3>
  </div></div>;
}
```
Usage: `<StatCard title="Students" value={120} />`.

### useState
Use state when a value changes on screen:
```jsx
const [search, setSearch] = useState("");
```
Update it with `setSearch("Java")`. Do not directly change state variables.

### useEffect
Use an effect for work that should happen after rendering, such as a timer or loading browser data. Always clean up intervals and event listeners.

### React Router
`BrowserRouter` enables URL navigation. `Routes` contains route definitions, `Route` maps a URL to a component, `Link` navigates without a full page reload, and `Navigate` redirects.

### Context
Context shares values across pages without passing props through every component. Here it provides the demo user/session and demo records.

## 5. How to create a new component — exact routine

For every new page/component, follow this order:

1. Decide whether it is a **page** (has its own URL) or a **reusable component** (used inside pages).
2. Create the file in the correct folder. Use `.jsx` for React components.
3. Import only what is needed at the top.
4. Write a function whose name starts with a capital letter.
5. Add state with `useState` only if the component needs changing values.
6. Accept values from parent components using props when appropriate.
7. Return JSX. Wrap adjacent root elements in one parent element or a fragment `<>...</>`.
8. Use Bootstrap classes first: `container`, `row`, `col`, `card`, `btn`, `form-control`, `table`, `badge`, `d-flex`, `gap-2`, and responsive breakpoints.
9. Add a CSS class only if Bootstrap cannot express the required style. Put that small rule in `styles.css`.
10. Export the component:
    ```jsx
    export default ComponentName;
    ```
11. Import it where needed.
12. If it is a page, add its route in `App.jsx` and add its navigation item in the relevant sidebar.
13. Run the app and test the page at desktop and mobile widths.
14. Check the browser console and terminal for errors.
15. Commit the finished feature before starting the next feature.

### Forms
- Keep input values in state.
- Use `onChange` to update state.
- Use the form `onSubmit` handler and call `event.preventDefault()`.
- Show a clear validation message beside/under the form.
- Never trust frontend validation for real security; repeat validation in the backend.

### Lists
Use `.map()` to display arrays. Always provide a stable `key`, normally an ID:
```jsx
{questions.map((question) => (
  <div key={question.id}>{question.text}</div>
))}
```

### Conditional UI
Use conditions to show different content:
```jsx
{isPublished ? <span>Published</span> : <span>Draft</span>}
```

## 6. Feature-wise development and GitHub commit plan

Do not build all features in one commit. Complete, run and commit each stage.

### Feature 0 — Project setup
1. Create a Vite React project (this ZIP already contains the setup).
2. Install dependencies.
3. Add `.gitignore`.
4. Run the empty application.
5. Commit:
   ```bash
   git init
   git add .
   git commit -m "chore: initialize React Vite project"
   ```

### Feature 1 — Bootstrap and common layout
1. Import Bootstrap in `main.jsx`.
2. Create shared layout, topbar and sidebar components.
3. Add responsive navigation.
4. Check the layout at mobile and desktop sizes.
5. Commit:
   ```bash
   git add .
   git commit -m "feat: add Bootstrap theme and shared dashboard layout"
   ```

### Feature 2 — Signup and login
1. Create the landing page.
2. Create signup fields: full name, email, mobile, password and confirm password.
3. Validate required fields, email shape and matching passwords.
4. Create the login form with email and password.
5. After login, redirect by role: Student, Teacher or Admin.
6. Test valid and invalid credentials.
7. Commit:
   ```bash
   git add .
   git commit -m "feat: add signup and role-based login UI"
   ```

### Feature 3 — Role-based access and dashboards
1. Add a protected-route component.
2. Read the current user's role.
3. Redirect a logged-out user to login.
4. Block a role from opening another role's page.
5. Build separate student, teacher and admin dashboard summaries.
6. Commit:
   ```bash
   git add .
   git commit -m "feat: add role-protected student teacher and admin dashboards"
   ```

### Feature 4 — Teacher question bank
1. Create the question bank page.
2. Add question form fields: question text, question type, marks and options.
3. Support MCQ options and a correct answer in the demo.
4. Display questions in a table.
5. Add search, edit and delete actions.
6. Commit:
   ```bash
   git add .
   git commit -m "feat: add examiner question bank CRUD"
   ```

### Feature 5 — Teacher exam creation
1. Create exam title and duration fields.
2. Select questions from the question bank.
3. Calculate total marks from selected questions.
4. Save as Draft or Publish.
5. Display published/draft status.
6. Commit:
   ```bash
   git add .
   git commit -m "feat: add exam creation and publishing"
   ```

### Feature 6 — Student exam flow
1. Display published exams to students.
2. Show instructions and consent.
3. Add a pre-check screen.
4. Start an exam with a countdown timer.
5. Add question navigation and answer selection.
6. Submit and display a demo result.
7. Commit:
   ```bash
   git add .
   git commit -m "feat: add student exam attempt and result flow"
   ```

### Feature 7 — Admin user management
1. Display student and teacher accounts separately.
2. Add search and role filters.
3. Add disable/enable controls.
4. Add delete controls with confirmation.
5. Do not allow the logged-in admin to delete their own account in the UI.
6. Commit:
   ```bash
   git add .
   git commit -m "feat: add admin user management"
   ```

### Feature 8 — Proctoring and audit UI
1. Show candidate status cards.
2. Show a violation log table.
3. Add a camera permission check using the browser only when the user explicitly starts the check.
4. Display fullscreen and warning information.
5. Label simulated AI/monitoring data clearly.
6. Commit:
   ```bash
   git add .
   git commit -m "feat: add secure exam and proctoring demonstration UI"
   ```

### Feature 9 — Final testing and build
1. Test all three demo accounts.
2. Test signup, login and logout.
3. Test role restrictions.
4. Test question create/edit/delete.
5. Test exam draft/publish.
6. Test student attempt and result.
7. Test admin disable/delete.
8. Test responsive layout.
9. Run:
   ```bash
   npm run build
   ```
10. Commit:
    ```bash
    git add .
    git commit -m "test: verify frontend flows and production build"
    ```

## 7. Demo login credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@examportal.com` | `Admin@123` |
| Teacher | `teacher@examportal.com` | `Teacher@123` |
| Student | `student@examportal.com` | `Student@123` |

Signup creates a Student demo account. Use the seeded teacher/admin accounts to demonstrate those roles.

## 8. SQL Server backend connection — steps only, no backend code

The React app must not connect directly to SQL Server. The correct architecture is:

`React Browser → HTTP API (ASP.NET Core Web API or Node/Express) → SQL Server`

### A. Create the SQL Server database
1. Install SQL Server Developer or Express edition.
2. Install SQL Server Management Studio (SSMS), if needed.
3. Connect to your SQL Server instance.
4. Create a database, for example `OnlineExaminationDB`.
5. Create tables based on the ER diagram in the presentation.

### B. Suggested tables from the PPT
- `Users`: user ID, name, email, password hash, role.
- `Exams`: exam ID, title, duration, total marks, status.
- `Questions`: question ID, exam ID (or a separate mapping table if questions are reused), text, type, marks.
- `Options`: option ID, question ID, option text, is-correct.
- `Attempts`: attempt ID, user ID, exam ID, score, submitted date.
- `Answers`: answer ID, attempt ID, question ID, selected option.

For a production design, consider adding an `ExamQuestions` mapping table if the same question can appear in multiple exams, and a separate `Results` table only if the design needs result history beyond the attempt record. Add primary keys, foreign keys, unique email constraints and suitable indexes.

### C. Build the backend
1. Create a separate backend project. Keep it outside the React `src` folder.
2. Choose ASP.NET Core Web API or Node.js/Express.
3. Configure the SQL Server connection string in the backend configuration/secrets. Never put database credentials in React.
4. Create backend models/entities for the database tables.
5. Configure database access (for ASP.NET Core, Entity Framework Core is one option).
6. Create and apply database migrations, or scaffold models if using Database First.
7. Create API endpoints for signup/login, users, questions, exams, attempts, answers, results and audit events.
8. Hash passwords on the server. Never store plain-text passwords.
9. Implement server-side authentication (for example JWT) and role-based authorization.
10. Validate every request on the server.
11. Configure CORS to allow the React development origin.
12. Test APIs with Postman before connecting React.

### D. Connect React to the backend
1. Agree on API endpoint URLs and request/response JSON with the backend developer.
2. Add a frontend environment variable such as `VITE_API_BASE_URL`.
3. Create one small API service layer using `fetch` or Axios (install Axios only if you choose it).
4. Replace the demo context/localStorage operations with API requests one feature at a time.
5. Store the authentication token safely according to your security design; do not treat localStorage as secure against XSS.
6. Send the token with protected API requests.
7. Handle loading, success, empty and error states.
8. Test each feature against the real API before removing its demo fallback.

### E. Suggested integration order
1. Signup and login.
2. User profile and role-based access.
3. Teacher question bank.
4. Exam creation and publishing.
5. Student exam list.
6. Attempt and answer autosave.
7. Submission and result.
8. Admin user management.
9. Proctoring events, audit logs and reports.

## 9. Important project notes

- The frontend demo is not a production authentication system.
- The correct answer must never be sent to the student before the exam is submitted; enforce this in the backend API design.
- Timer, role checks, warning counts, auto-submit and audit integrity must be validated server-side.
- Camera/microphone access requires HTTPS in production (localhost is generally allowed for development) and user permission.
- Browser fullscreen and keyboard restrictions are limited by browser behavior. Do not promise that a website can fully prevent tab switching or screenshots.
- Follow your institution's privacy and consent requirements before collecting camera/microphone data.