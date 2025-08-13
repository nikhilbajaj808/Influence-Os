# Influence OS — Frontend (Next.js) — Demo Scaffold

This is a demo scaffold for the **Influence OS** frontend and simulated backend APIs.
It includes a Next.js frontend with Tailwind-like styles, Framer Motion animations,
an animated background, and two simple API routes that simulate content generation
and scheduling.

## What you get
- Next.js app (React)
- Framer Motion for animations
- CSS animated gradient + floating blobs background
- API routes: `/api/generate` and `/api/schedule` (simulated behavior)
- Instructions to run locally

## How to run locally

1. Make sure Node.js (v18+) and npm are installed.
2. From project root:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000

## Notes
- This project **simulates** LinkedIn posting and analytics. Replace `/api/*` handlers
  with real backend logic and OAuth-protected LinkedIn API calls for full production.
- Do not hardcode API keys. Use environment variables when adding real integrations.

