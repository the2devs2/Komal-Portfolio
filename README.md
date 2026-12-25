# Komal Motwani: portfolio

```sh
npm install
npm run dev      # local preview while editing
npm run build    # static site in dist/
```

Edit `src/data/site.js` (domain, email, socials, location, FAQs) and `src/data/projects.js` (work).
The six projects are invented concepts; replace them with real work. Regenerate `public/og.png` if the branding changes.

## Before launch
- On GitHub: Settings → Pages → Source → **GitHub Actions**. Every push to `main` then deploys.
- A custom domain can be added on the same settings page.
- Submit `/sitemap-index.xml` in Google Search Console.
