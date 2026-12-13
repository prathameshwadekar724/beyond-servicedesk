# Beyond ServiceDesk

[Open the live demo](https://beyond-servicedesk.onrender.com/) · [Check API health](https://beyond-servicedesk.onrender.com/health) · [Run locally](#run-locally)

Beyond ServiceDesk tracks smart home and AV service complaints from the first call or WhatsApp message through the final customer callback. The technician records the repair. The ticket stays open until a coordinator or manager records the customer's confirmation.

> **Demo access** — Select a role and enter the password shared privately by the project owner. All three roles use the same demo password. Use fictional data only. The hosted demo may take a moment to wake up. Its tickets and sessions reset when the service sleeps or restarts.

## Try a repair from start to finish

Use the **Motorised curtains** installation for this example. Switch roles by signing out and back in. If you use separate browser sessions, click **Refresh** to see the latest changes.

| Step | Role | What to do | Result |
| --- | --- | --- | --- |
| 1 | Coordinator | Select **New complaint**, choose the curtains and enter "Living room curtains stop halfway." Select **Create ticket**. | Open |
| 2 | Coordinator | Choose **assign**, select the technician and visit time, then **Save action**. | Assigned |
| 3 | Technician | Open the ticket number, choose **start** and save. | In progress |
| 4 | Technician | Choose **resolve**, enter "Cleared the track and tested three full cycles" and save. | Awaiting confirmation |
| 5 | Coordinator | Call the customer. If the curtains work, choose **confirm**, record the response and save. | Closed |
| 6 | Manager | Open the ticket to review visits and the audit timeline. Check the dashboard for overdue and reopened tickets. | Review complete |

If the customer says the curtains still stick, choose **reject** at step 5. If the problem returns after closure, choose **reopen**. Both actions require a reason and return the ticket to **Open** for a new assignment.

## Other workflows to try

- **Paid visits** — Select Lighting automation. Paid and expired coverage require approval evidence and an amount in INR before dispatch. Active warranty and annual maintenance contract (AMC) cases go straight to Open.
- **Duplicate reports** — Register a second complaint for a system with an active ticket. Review the existing ticket before overriding the warning for a different fault.
- **Blocked repairs** — A technician can record a parts delay or escalate a job. The desk can schedule another visit while preserving earlier bookings.
- **Overdue work** — High priority tickets have a 24-hour target. Normal and Low have 72 hours. Waiting time counts. Reopening restarts the clock using the original priority.

## Run locally

Use **Node.js 22.21.0** (the version configured for Render), npm and Git. From a terminal with access to this private repository, run the following commands.

```sh
git clone https://github.com/prathameshwadekar724/beyond-servicedesk.git
cd beyond-servicedesk
npm ci --prefix backend
npm ci --prefix frontend
npm run build --prefix frontend
cd backend
node local.js
```

Open [the local app](http://127.0.0.1:4180). The local password is prefilled. Keep the terminal running and press Ctrl+C to stop the server. On Windows, use [Start-Demo.cmd](Start-Demo.cmd) for subsequent launches after building the frontend.

The local database persists in `backend/demo.sqlite`. Restarting signs users out. After editing the React UI, run `npm run build --prefix frontend` again.

## Verify the workflow

After building the frontend, run these checks from the repository root, one at a time.

```sh
node backend/test.js
node backend/test.js --hosted
```

Each run starts an isolated API on port 4191 with an in-memory database. The hosted test generates a temporary password and checks that the local password is rejected. Neither command changes live tickets. A successful run prints `Workflow checks passed`.

The checks cover role restrictions, duplicate detection, approval, parts delays, escalation, repeat visits, rejected repairs, confirmation, reopening and expired coverage.

## How it works

| Component | Implementation |
| --- | --- |
| [Frontend](frontend/src/main.jsx) | React, Vite and Tailwind CSS. The same interface adapts to the selected role. |
| [API](backend/server.js) | Node.js and Express. The server verifies JWTs, checks role and ticket ownership, and saves status changes with history. |
| [Data model](database/schema.sql) | Customers own installed systems. Each system can have many complaints. Visits and history link each complaint to the staff involved. |
| [Demo storage](backend/demo.js) | SQLite with fictional customers, systems and staff. Local runs use a file. Render uses memory. |
| [Deployment](render.yaml) | Render builds the React UI and starts [the hosted server](backend/cloud.js), which serves both the UI and API. |

### Deploy a separate Render demo

Create a Render Blueprint from the repository using [render.yaml](render.yaml). Set `DEMO_PASSWORD` in Render to a unique random password of 14–72 ASCII characters. Keep it out of Git. The Blueprint sets `VITE_HOSTED=true` so the hosted login form omits the local password. Check that `/health` returns `{"ok":true}` after deployment.

### Optional MySQL development setup

This path has not been integration-tested. Use a fresh local MySQL instance. Run [database/schema.sql](database/schema.sql), then create an untracked `backend/.env` file with the following settings. Replace the placeholders before starting the API.

```dotenv
DB_HOST=127.0.0.1
DB_USER=your_local_user
DB_PASSWORD=your_local_password
DB_NAME=beyond_servicedesk
JWT_SECRET=replace_with_a_long_random_secret
PORT=4000
```

After installing dependencies, run `npm run seed --prefix backend` and then `npm start --prefix backend`. In a second terminal, run `npm run dev --prefix frontend` and open [the Vite app](http://localhost:5173). The seed script creates local demo accounts with a shared password.

## Prototype limits

Staff enter approvals and confirmations manually. The app does not send WhatsApp messages, collect payments or independently verify customer responses. The demo includes one technician and one current coverage record per system. The customer form adds one initial system. Shared credentials and temporary hosted storage make this a demonstration environment only.
