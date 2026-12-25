# HRMSPro — Open-Source Human Resource Management System

<div align="center">

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

**A full-featured React + Tailwind CSS + Supabase Human Resource Management System (HRMS) covering multi-role portal authentication, employee records, attendance & leave workflows, payroll processing, and workforce analytics.**

</div>

---

## Table of Contents

- [Purpose & What Problem Does It Solve?](#purpose--what-problem-does-it-solve)
- [Innovation & Key Highlights](#innovation--key-highlights)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites & Step-by-Step Installation](#prerequisites--step-by-step-installation)
- [Step-by-Step How to Use](#step-by-step-how-to-use)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Contributing & License](#contributing--license)

---

## Purpose & What Problem Does It Solve?

Small and mid-sized organizations often manage employee directories, attendance logs, leave approvals, and payroll calculations across disconnected spreadsheets without role-based access control or auditable database schemas.

**HRMSPro** solves this by delivering an open, self-hostable HR workspace backed by **Supabase PostgreSQL + Auth + Row Level Security (RLS)**:
- **Unified HR Operations**: Centralizes employee onboarding/profiles, daily attendance & leave requests, automated payroll generation, and department analytics in one responsive React application.
- **Role-Aware Security**: Separates Admin, HR Manager, Department Head, and Employee permissions via Supabase Auth metadata and SQL policies defined in [`supabase/migrations/20250827062312_hrms_system_complete.sql`](supabase/migrations/20250827062312_hrms_system_complete.sql).
- **Turnkey Schema + Self-Hosted Deployment**: Includes a complete SQL migration (tables, triggers, helper functions, and optional dev seed data) and static SPA output (`dist/`) ready for any static host.

---

## Innovation & Key Highlights

- **Complete Relational HR Schema (`supabase/migrations/`)**: Defines `departments`, `positions`, `user_profiles`, `employees`, `attendance`, `leave_requests`, `payroll`, and `system_alerts` with RLS policies and an idempotent `cleanup_hrms_test_data()` helper.
- **Multi-Portal Role Experience**: Role-aware `AuthContext` (`isAdmin`, `isHR`, `isDepartmentHead`) paired with dedicated pages for dashboard KPIs, attendance tracking, employee management, payroll, and compliance analytics.
- **Interactive Analytics & Visualization**: Combines `recharts` and `d3` charts across attendance trends, department breakdowns, and payroll summaries.
- **Resilient Startup Guard (`src/lib/supabase.js`)**: Checks `isSupabaseConfigured` gracefully and surfaces clear configuration feedback on the login screen rather than crashing when `.env` is not yet configured.

---

## Features

- **Multi-Portal Authentication (`/multi-portal-login`)**: Email/password sign-in and account registration backed by Supabase Auth, plus dev-only quick demo buttons.
- **Admin Dashboard (`/admin-dashboard`)**: Real-time KPI cards, system alerts, activity feed, department & attendance charts, and quick actions.
- **Employee Management (`/employee-management`)**: Employee CRUD, department/position assignments, search/filtering, and bulk operations.
- **Attendance & Leave Tracking (`/attendance-tracking`)**: Check-in/check-out records, break hours, late status tracking, and leave request approvals.
- **Payroll Processing (`/payroll-processing`)**: Pay-period payroll calculation (base salary, overtime, gross/net pay) and status tracking.
- **Reports & Compliance Analytics (`/reports-analytics`)**: Workforce, attendance, and compliance reporting views with export support.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite 5, React Router 6, Redux Toolkit | Multi-page SPA architecture & UI routing |
| **Styling & UI** | Tailwind CSS 3, Radix UI Slot, Lucide React, Framer Motion | Responsive design system, icons, and transitions |
| **Charts & Forms** | Recharts, D3, React Hook Form | Interactive HR/payroll charts and validated forms |
| **Backend & Auth** | Supabase (`@supabase/supabase-js`) + PostgreSQL SQL Migration | Authentication, database queries, and Row Level Security |
| **Load Testing (Opt.)** | k6 (`loadtest.js`) | Configurable HTTP load check (`TARGET_URL`) |

---

## Prerequisites & Step-by-Step Installation

### Prerequisites
- **Node.js 18+** and `npm`
- **Git**
- A free **[Supabase](https://supabase.com/)** project (for database & authentication)

### Step 1: Clone the Repository
```bash
git clone https://github.com/SajivJess/HRMS---Sajiv-Jess.git
cd HRMS---Sajiv-Jess
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Set Up the Supabase Database
1. Create a new project in [Supabase](https://supabase.com/).
2. Open the **SQL Editor** in your Supabase dashboard, paste the contents of [`supabase/migrations/20250827062312_hrms_system_complete.sql`](supabase/migrations/20250827062312_hrms_system_complete.sql), and run it.
   *(Note: The migration creates optional `@company.com` development demo accounts; run `SELECT public.cleanup_hrms_test_data();` or change those passwords before using in production.)*
3. Copy your **Project URL** and **Anon Key** from **Project Settings → API**.

### Step 4: Configure Environment Variables
```bash
cp .env.example .env
# Windows PowerShell: Copy-Item .env.example .env
```
Open `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

### Step 5: Run Locally or Build for Production
```bash
# Development server (http://localhost:4028)
npm run dev
# (or: npm start)

# Production build (outputs to dist/)
npm run build
npm run serve
```

---

## Step-by-Step How to Use

1. Start the app (`npm run dev`) and open `http://localhost:4028` in your browser.
2. You are routed to `/multi-portal-login`:
   - In local development (`npm run dev`), use the **Demo Accounts** buttons (`Admin`, `HR Manager`, or `Employee`) if you ran the seed block in the SQL migration, **or** click **Need an account? Sign up** to create your own account.
3. After signing in, use the sidebar navigation to switch modules:
   - **Admin Dashboard**: Review KPIs, recent system alerts, and attendance/department charts.
   - **Employee Management**: Add employees, assign departments/positions, and manage statuses.
   - **Attendance Tracking**: Log attendance and approve/review leave requests.
   - **Payroll Processing**: Calculate and review pay-period payroll records.
   - **Reports & Analytics**: Inspect workforce metrics and compliance reports.
4. *(Optional Load Testing)* Run [`loadtest.js`](loadtest.js) with [k6](https://k6.io/):
   ```bash
   k6 run -e TARGET_URL=http://localhost:4028 loadtest.js
   ```

---

## Environment Variables

Configure these in `.env` (see [`.env.example`](.env.example); never commit `.env`):

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | Yes | — | Supabase project URL (`https://<ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Yes | — | Supabase public `anon` API key |
| `VITE_ENABLE_DEMO_LOGIN` | Optional | `false` (`true` in Vite dev) | Show dev demo login buttons in production builds |
| `VITE_DEMO_*_EMAIL` / `PASSWORD` | Optional | Seed `@company.com` creds | Override dev demo login button credentials |

---

## Project Structure

```text
HRMSPro/
├── .env.example                    # Supabase & optional demo login configuration template
├── .gitignore                      # Excludes node_modules/, dist/, .env*, logs
├── CONTRIBUTING.md                 # Contribution and verification guide
├── LICENSE                         # MIT License
├── README.md                       # Documentation
├── index.html                      # HTML entry point
├── loadtest.js                     # Configurable k6 load test script
├── package.json                    # Dependencies and scripts (start, dev, build, serve)
├── vite.config.mjs                 # Vite configuration (port 4028, dist/ output)
├── tailwind.config.js              # Tailwind theme & plugin configuration
├── public/                         # Static assets, manifest, SPA _redirects
├── supabase/migrations/            # Complete PostgreSQL schema, RLS policies & seed SQL
└── src/
    ├── App.jsx / index.jsx / Routes.jsx
    ├── components/ui/              # Header, Sidebar, Button, Input, Select, LoadingOverlay
    ├── contexts/AuthContext.jsx    # Supabase session & role context
    ├── lib/supabase.js             # Guarded Supabase client setup
    ├── pages/                      # AdminDashboard, AttendanceTracking, EmployeeManagement, MultiPortalLogin, PayrollProcessing, ReportsAnalytics
    ├── services/hrmsService.js     # Supabase CRUD & analytics service layer
    └── styles/ & utils/            # Global CSS, Tailwind styles & class utilities
```

---

## Contributing & License

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

This project is released under the **MIT License** — see [LICENSE](LICENSE) for full terms.
