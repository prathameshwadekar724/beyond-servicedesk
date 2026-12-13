# Beyond ServiceDesk
Local assessment prototype. All customer data is fictional.

## Local demo (recommended)
Use Node.js 22.21 or newer with node:sqlite available. Extract the ZIP first. Double-click Start-Demo.cmd on Windows or run node local.js inside backend. Open http://127.0.0.1:4180 and keep the terminal open. The SQLite experimental warning is expected. Local data persists in backend/demo.sqlite. Restarting signs out all sessions.

The ZIP includes the built UI and backend dependencies. If installing from source, run npm ci and npm run build inside frontend and npm ci inside backend. Rebuild after UI changes. Run node test.js in backend for an isolated workflow test on port 4191.

Select a demo role from the sign-in dropdown. The password is prefilled. Click New complaint, enter the symptom, create the ticket and choose assign. Save the technician and date. Sign out and select Technician. Click the ticket number, save start, then resolve with test notes. Switch back to Coordinator, select the ticket and confirm with callback evidence. Refresh to see changes from another session.

The demo uses fictional data and shared credentials. Keep it local. Staff log contact attempts and follow-up dates as notes. The newest visit is the current plan. Reopening retains original coverage and approval for the same repair. The optional MySQL route has not been integration tested.

## Optional MySQL development setup
1. Open database/schema.sql in MySQL Workbench, connect to your local MySQL server and execute the entire script.
2. Open this folder in VS Code. In a PowerShell terminal:
```
cd backend
Copy-Item .env.example .env
```
Edit .env with your MySQL credentials and a long random JWT secret. Then:
```
npm install
npm run seed
npm start
```
3. Open a second terminal at the project root:
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Demo accounts: coordinator@demo.local, technician@demo.local, manager@demo.local; all use Demo123!.

## Acceptance test / demo
- Coordinator: create a complaint for the curtain system; assign a technician and schedule a visit.
- Technician: log in, open ticket, start work, resolve with repair notes. Verify technician cannot close tickets.
- Coordinator: confirm with customer evidence; verify closed status and audit timeline. Reopen with recurrence reason.
- Paid lighting system: create ticket; verify approval is required before assignment; approve with amount and evidence.
- Create another open complaint on the same system; verify duplicate warning. Override only after review.
- Test parts wait, escalation, rescheduling (assign again), and cancellation with reason.
- Manager: inspect dashboard and history. Overdue flags use proposed 24-hour high priority and 72-hour other targets.

## Scope and limitations
Prototype uses manually recorded customer confirmation and approval, not independent customer authentication. One seeded technician; add more via seed script if needed. Coverage is a single current record per installed system, not a full contract history. Customer creation adds one system; no customer editing or adding a system to an existing customer in the UI. Duplicate detection flags all open tickets on the same system; no automated merging. No notifications, automatic escalation, payment collection, deployment, or production hardening. The audit timeline records actions but is not tamper-proof against database administrators. Demo passwords must not be used in production.

## Render demo
Use New > Blueprint and select this private repository. Set DEMO_PASSWORD in Render to a unique random password (14-72 ASCII characters). The three roles share this password. Give it only to reviewers. Never enter real customer data. This free demo stores records in memory, so all changes and sessions reset whenever the service restarts or sleeps. For permanent storage use the MySQL implementation with a separately configured database and individual staff accounts. To test hosted behavior locally, build the UI with VITE_HOSTED=true and run node backend/test.js --hosted.
