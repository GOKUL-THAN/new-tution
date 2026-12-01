# Vercel Deployment Guide - Global Minds Academy

## Project Info
- Vercel Project ID: prj_cxeBrtVbAVYiNNwy3QvnfKe93PVq
- Project Name: new-tution

## Step 1 - Set Up Vercel Postgres Database

1. Go to vercel.com -> Your project -> Storage tab
2. Click Create Database -> Select Postgres (Neon)
3. Name it global-minds-academy -> Create
4. Vercel automatically sets environment variables:
   - POSTGRES_URL (pooled)
   - POSTGRES_PRISMA_URL (pooled with Prisma params)
   - POSTGRES_URL_NON_POOLING (direct connection)

## Step 2 - Set Environment Variables on Vercel

Go to Vercel -> Project -> Settings -> Environment Variables:

| Variable | Value |
|---|---|
| DATABASE_URL | Paste POSTGRES_PRISMA_URL value |
| JWT_SECRET | Run: openssl rand -base64 48 |
| JWT_EXPIRY | 7d |
| BCRYPT_ROUNDS | 12 |
| NEXT_PUBLIC_APP_URL | https://your-project.vercel.app |
| NEXT_PUBLIC_APP_NAME | Global Minds Academy |

## Step 3 - Push Database Schema

Run from local machine with Vercel Postgres URL:

```bash
# Set the Vercel Postgres URL temporarily
set DATABASE_URL=postgresql://...paste POSTGRES_PRISMA_URL here...
npx prisma db push
npx tsx prisma/seed.ts
```

## Step 4 - Deploy

```bash
git add -A
git commit -m "fix: resolve build errors and prepare Vercel deployment"
git push origin main
```

Vercel deploys automatically on push. Monitor at vercel.com.

## Step 5 - Verify Deployment

After deploy:
- Visit https://your-project.vercel.app -> Homepage loads
- Visit https://your-project.vercel.app/api/health -> Returns status ok
- Login with admin@demo.com / Demo@1234 (after seeding)

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Student | student@demo.com | Demo@1234 |
| Teacher | teacher@demo.com | Demo@1234 |
| Admin | admin@demo.com | Demo@1234 |

## Troubleshooting

Build fails: Check npm run build locally first
DB connection: Verify DATABASE_URL in Vercel env vars
Admin login fails: Run the seed script against Vercel Postgres