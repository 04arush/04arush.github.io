# 04arush.github.io

Personal portfolio built with [Astro](https://astro.build), with a printed-comic look.

## Edit content
Everything on the page comes from **`src/data/profile.ts`**. The comments at the top of that file explain how to:
- turn on a new field of work (RAG, DevOps, full-stack…)
- turn on the freelance Services section
- add a roadmap track
- add another resume

## Run locally
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + build to dist/
npm run preview   # serve dist/
```

## Deploy
Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
One-time setup: in the repo, go to **Settings → Pages → Source** and select **GitHub Actions**.

## Custom domain (later)
1. Add `public/CNAME` containing the domain.
2. Set `site` in `astro.config.mjs` to the new domain.
3. Add these DNS records at the registrar:
   - A records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - a CNAME for `www` pointing to `04arush.github.io`
