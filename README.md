# Autoflow Parts B2B Inquiry Website

Next.js App Router website for an automotive filters, wiper blades, and fast-moving aftermarket parts exporter. The site is built for B2B RFQ conversion, not retail checkout.

## Team model used for this build

- Project lead: turned the brief into phases and acceptance checks.
- Frontend engineer: built the responsive industrial UI, product pages, and RFQ flow.
- Data engineer: created CSV-driven products, categories, search, and validation.
- Backend engineer: added RFQ API, Zod validation, honeypot, rate limit, Supabase, and local mock fallback.
- SEO/content lead: added metadata, sitemap, robots, JSON-LD, blog guides, and no-fake-claims content rules.
- QA: validates data, builds the app, and checks rendered pages.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Languages

- English version: `http://localhost:3000/`
- Chinese version: `http://localhost:3000/zh`
- The header includes an `EN / 中文` language switcher that keeps users on the matching page path when possible.

## Validate and build

```bash
npm run validate:data
npm run build
```

## Add products

Edit `src/data/products.csv`, add images under `public/products/{slug}/`, then run validation and build. See `docs/product-update-guide.md`.

## RFQ backend

Set Supabase variables from `.env.example` to save RFQs to the `inquiries` table. Without Supabase variables, local development writes RFQs to `.mock-inquiries.json`.

## Temporary GitHub Pages hosting

For temporary static hosting, deploy with GitHub Pages. The RFQ form opens the buyer's email app and sends the prepared inquiry to `suncuiying1229@gmail.com`.

See `docs/github-pages-guide.md`.

## Deployment

Deploy to Vercel with `npm run build`. See `docs/deployment-guide.md`.

## Before public launch

Replace sample product data, sample visuals, company name, email, WhatsApp, address/service statement, certificate documents, and any market-specific claims with verified business information.
