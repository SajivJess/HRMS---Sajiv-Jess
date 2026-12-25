# Contributing to HRMSPro

Thank you for contributing to **HRMSPro**! Please follow these guidelines to keep the frontend, Supabase schema, and documentation clean and secure.

## Local Development Setup

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/SajivJess/HRMS---Sajiv-Jess.git
   cd HRMS---Sajiv-Jess
   ```
2. Install Node.js dependencies (Node.js 18+ recommended):
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and supply your own Supabase `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Apply [`supabase/migrations/20250827062312_hrms_system_complete.sql`](supabase/migrations/20250827062312_hrms_system_complete.sql) to your Supabase project. Before deploying to production, remove or reset the sample `@company.com` seed users (e.g. via `SELECT public.cleanup_hrms_test_data();`).

## Verification Checks

Run the Vite production build before opening a pull request:

```bash
npm run build
```

## Pull Request Checklist

- Never commit `.env` files, Supabase service/anon keys, personal deployment URLs, or telemetry scripts.
- Keep `src/lib/supabase.js` non-throwing when environment variables are absent so the login screen displays a setup prompt rather than a blank screen.
- Document any new environment variables in `.env.example` and `README.md`.
