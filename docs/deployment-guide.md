# Deployment Guide

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Data validation

```bash
npm run validate:data
```

## Vercel deployment

1. Push this project to GitHub.
2. In Vercel, create a new project from the GitHub repository.
3. Use the default Next.js settings.
4. Build command: `npm run build`.
5. Output directory: leave default.
6. Add environment variables from `.env.example`.
7. Add your production domain in Vercel project settings.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel environment variables.
4. Keep `SUPABASE_SERVICE_ROLE_KEY` server-side only. Do not expose it in client components.

If Supabase variables are missing in local development, RFQ submissions are saved to `.mock-inquiries.json`.

## Product updates

Update `src/data/products.csv`, add images under `public/products/`, run validation and build, then push to GitHub. Vercel will redeploy automatically.
