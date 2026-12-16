# RoomLifter — Hotel Management Software Platform

RoomLifter is a modern Next.js SaaS marketing site and admin platform for hotel operations, front desk management, housekeeping, FoodPOS, and direct bookings.

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Database & ORM:** PostgreSQL + Prisma
- **Deployment:** Netlify (`netlify.toml` + `@netlify/plugin-nextjs`)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

3. **Generate Prisma Client & push schema (optional for DB features):**
   ```bash
   npx prisma generate
   npm run db:push
   npm run db:seed
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment (Netlify)

This repository is pre-configured for Netlify via `netlify.toml`:
- **Build command:** `npx prisma generate && npm run build`
- **Publish directory:** `.next`
- Add your `.env` variables (`DATABASE_URL`, `JWT_SECRET`, `INITIAL_ADMIN_USER`, `INITIAL_ADMIN_PASS`) in Netlify **Site settings → Environment variables**.
