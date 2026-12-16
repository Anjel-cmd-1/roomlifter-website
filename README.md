# RoomLifter — Hotel Management SaaS Platform

Complete full-stack Next.js (App Router) + TypeScript + Tailwind CSS + Prisma SaaS marketing platform and Admin CMS for **RoomLifter**.

## Quick Setup
1. Copy `.env.example` to `.env` and set your PostgreSQL `DATABASE_URL` and `JWT_SECRET`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Push database schema & seed initial Admin account (`Admin2026` / `Admin2026@a`) and CMS defaults:
   ```bash
   npx prisma db push
   npm run db:seed
   ```
4. Replace placeholder brand SVG/PNG files inside `public/brand/` (`logo-light.svg`, `logo-dark.svg`, `hero-dashboard.png`) with your production brand assets, or update the Hero image live from `/admin/hero`.
5. Start the server:
   ```bash
   npm run dev
   ```
