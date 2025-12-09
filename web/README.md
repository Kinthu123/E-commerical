# Next.js E-Commerce Starter

This project is a Next.js application configured with:

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Auth**: Better Auth
- **Database**: Neon PostgreSQL + Drizzle ORM
- **State**: Zustand

## Setup Instructions

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory with the following variables:

   ```env
   DATABASE_URL=postgres://user:password@host.neon.tech/neondb?sslmode=require
   BETTER_AUTH_SECRET=your_super_secret_random_string
   BETTER_AUTH_URL=http://localhost:3000
   ```

   _Get your `DATABASE_URL` from the Neon console._

3. **Database Migration**
   Push the schema to your Neon database:

   ```bash
   npx drizzle-kit push
   ```

4. **Seed Database**
   Populate the database with sample Nike products:

   ```bash
   npx tsx scripts/seed.ts
   ```

5. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

- `src/lib/schema.ts`: Database schema (Products, Users, etc.)
- `src/lib/auth.ts`: Better Auth configuration
- `src/lib/store.ts`: Zustand store
- `scripts/seed.ts`: Database seeding script
- `src/app/page.tsx`: Homepage with product listing
