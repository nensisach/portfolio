# Manan Patel - Civil Engineer Portfolio

A static React + Vite portfolio ready to publish directly to **GitHub Pages** (no code changes needed).

## How to Get a Public Link on GitHub Pages

1. Create a new **public** repository on GitHub (any name works, e.g., `portfolio` or `<your-username>.github.io`).
2. Upload/push **all files** in this folder—including the hidden `.github/` folder and `public/` folder—to the `main` branch.
   - Tip: If you upload via the GitHub web UI, the `.github` folder is sometimes skipped by drag-and-drop. Uploading with Git or GitHub Desktop ensures `.github/workflows/deploy.yml` is included.
3. On GitHub, open your repository's **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Wait ~1 minute for the **Deploy Portfolio to GitHub Pages** workflow under the **Actions** tab to finish. Your live public link will appear in **Settings → Pages**.

## Alternative Hosts (Vercel / Netlify)

You can also connect the GitHub repository directly to **Vercel** or **Netlify**:
- Build command: `npm run build`
- Output directory: `dist`

## Updating Content

All text, projects, publications, experience, portrait photo, and CV PDF paths live in `src/data/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```
