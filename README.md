# Discover Quezon

**Experience the beauty. Discover the community.**

Discover Quezon is an independent community and tourism information platform for the **Municipality of Quezon, Bukidnon, Philippines**.

> **Important Notice:** Discover Quezon is an independent community platform. It is **not** an official municipal government website and does not imply government ownership or endorsement.

## Technology Stack

- **Framework:** Next.js 16 (App Router) + TypeScript (strict mode)
- **Styling & UI:** Tailwind CSS v4, shadcn/ui conventions, Motion for React, Lucide React
- **Typography:** Newsreader (editorial headings) & Manrope (UI/body)
- **Database & ORM:** MySQL + Prisma ORM
- **Authentication:** Auth.js (`next-auth`) with Credentials provider + `bcryptjs`
- **Maps:** Leaflet & OpenStreetMap
- **Media:** Cloudinary (configured via `next.config.ts` and `.env.example`)
- **Deployment Target:** Vercel

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your MySQL `DATABASE_URL`, `AUTH_SECRET`, and Cloudinary credentials.

3. **Generate Prisma client and apply migrations:**
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   npm run db:seed
   ```

   To create migrations with `npx prisma migrate dev`, set `SHADOW_DATABASE_URL` in `.env` to a separate MySQL database. Prisma resets that database when it checks migration history.

   On Windows, stop the development server before running a command that regenerates Prisma Client so Prisma can replace its engine file.

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Run verification checks:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

## Editor sign-in on Vercel

Set `AUTH_SECRET` and `DATABASE_URL` in the Vercel environment that serves `/admin/login`. Use a generated secret and a MySQL connection string that the deployment can reach. Redeploy after changing either variable. `vercel.json` runs Prisma Client generation before the Next.js build on Vercel.

Apply the checked-in migrations to that MySQL database with `npx prisma migrate deploy`. The editor must have an active account in the same database. If you use `npm run db:seed` to initialize a new database, supply your own `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_EDITOR_EMAIL`, and `SEED_EDITOR_PASSWORD` before running it.

## Contact form on Vercel

Set `RESEND_API_KEY` in the target Vercel environment and redeploy. The form emails the portfolio Gmail inbox directly through Resend, with the submitter as Reply-To. It accepts one optional JPG, PNG or WebP photo up to 4 MB and strips metadata before attaching a JPEG.

The default Resend test sender works only when the recipient owns the Resend account. Set `CONTACT_FROM_EMAIL` to a verified sender for other recipients. Override the destination with `CONTACT_EMAIL`. Keep all three variables server-side.
