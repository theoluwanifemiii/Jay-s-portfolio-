# Jubril Osunlana: portfolio

Next.js (App Router) site. The homepage is a single page rendered from `src/content/home.json`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

- `src/app/page.jsx`: homepage (Version C, "Split Portrait")
- `src/components/home/`: homepage sections
- `src/content/home.json`: all homepage copy
- `src/app/work/[slug]/`: case study pages (`/work/erp-platform`, `/work/hpms`, `/work/planpadi`), copy in `src/content/case-studies.json`
- `src/app/client/` and `src/app/api/questionnaire/`: client brief form (needs `RESEND_API_KEY`)
- `src/legacy/`: the previous Vite homepage and case study pages, unused, kept until Version C is approved
