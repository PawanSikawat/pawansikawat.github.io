# Pawan Sikawat’s portfolio

This static Astro site is hosted on GitHub Pages. Use Node.js 24 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Edit pages in `src/pages`, project summaries in `src/data/projects.json`, and certifications in `src/data/credentials.json`. Put an updated résumé PDF in `public/resume.pdf`.

The Pages workflow publishes `dist/` from `main` and places the optional `dev` site under `/dev/`. To check an Astro staging build locally, run `PORTFOLIO_BASE=/dev npm run build`.
