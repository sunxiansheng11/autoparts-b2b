# Product Update Guide

Use this workflow when adding or updating products.

1. Add one row to `src/data/products.csv`.
2. Keep `id` and `slug` unique. Slugs must be lowercase English, numbers, and hyphens only.
3. Put product images in `public/products/{slug}/`.
4. Fill `image_main` and `images` with public paths such as `/products/oil-filter-a/1.webp`.
5. Mark real public products as `published`. Use `draft` for incomplete rows.
6. Run:

```bash
npm run validate:data
npm run build
```

7. Commit to GitHub.
8. Vercel will rebuild and publish the new pages automatically.

Multi-value fields use `|`, for example:

```text
90915-YZZE1|90915-YZZD2|15601-33021
```

The first version uses sample data only. Replace images, OE references, certificates, packing, and product claims with verified business information before launch.
