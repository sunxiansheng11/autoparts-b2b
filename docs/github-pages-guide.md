# GitHub Pages Temporary Hosting Guide

This project can be temporarily hosted as a static website on GitHub Pages.

## What works

- English and Chinese pages
- Product category pages
- Product detail pages generated from CSV
- Blog pages
- Images, CSS, navigation, sitemap, and robots
- RFQ form opening the buyer's email app with a prepared inquiry message

## What does not run on GitHub Pages

GitHub Pages cannot run the Next.js server API at `src/app/api/rfq/route.ts`.

For temporary hosting, the RFQ form uses `mailto:suncuiying1229@gmail.com` instead. Buyers review and send the email from their own email app.

For the final production site, use Vercel + Supabase to store RFQs in a database.

## Deploy steps

1. Create a GitHub repository.
2. Push this project to the `main` branch.
3. In GitHub, open `Settings -> Pages`.
4. Set `Source` to `GitHub Actions`.
5. Push again or run the workflow manually from `Actions -> Deploy static site to GitHub Pages`.

The workflow builds the static export into `out/` and deploys it.

## Local static build

```bash
npm run validate:data
npm run build:pages
```

The static files will be generated under `out/`.

## Repository path handling

If your repository is named `username.github.io`, the website URL is:

```text
https://username.github.io/
```

If your repository is named something else, the website URL is:

```text
https://username.github.io/repository-name/
```

The GitHub Actions workflow automatically sets `NEXT_PUBLIC_BASE_PATH` for repository-name based Pages URLs.
