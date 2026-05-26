# Magic HQ

This is the fixed Vercel build version.

Upload these top-level files to GitHub:

- `index.html`
- `README.md`
- `supabase-setup.sql`
- `product-info.js`
- `package.json`
- `build.js`
- `vercel.json`

Do not manually create an `api` folder. The build creates it automatically.

## Vercel settings

Use:

- Framework Preset: Other
- Install Command: blank/default
- Build Command: `npm run build`
- Output Directory: `public`

The included `vercel.json` also sets the build command and output directory.

## Test after deploy

Open:

`https://YOUR-SITE.vercel.app/api/product-info`

It should say the product autofill endpoint is live. If that works, wishlist link autofill can try to pull prices.

## Wishlist totals

Wishlist totals add saved prices. A link only counts when autofill successfully pulls a price, or when you manually type a price in Price / Cost.
