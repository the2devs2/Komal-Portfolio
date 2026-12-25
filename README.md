# Komal Motwani: portfolio

```sh
npm install
npm run dev      # local preview while editing
npm run build    # static site in dist/
```

Edit `src/data/site.js` (domain, email, socials, location, FAQs) and `src/data/projects.js` (work).
The six projects are invented concepts; replace them with real work. Regenerate `public/og.png` if the branding changes.

## Before launch
- Register a domain and set `url` in `src/data/site.js`.
- Deploy `dist/` to Netlify, Vercel or Cloudflare Pages.
- Submit `/sitemap-index.xml` in Google Search Console.
