<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/1cadcb68-9d7c-4fcf-b92b-e75124a98447

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

   ## Deploy

   - This repo includes a GitHub Actions workflow that builds the Vite app and deploys the `dist` folder to GitHub Pages on pushes to `main` or `master`.
   - To deploy: push your repository to GitHub and ensure the default branch is `main` (or `master`). The workflow will run automatically.
   - If you are publishing to a project page (https://username.github.io/repo), set the `base` in `vite.config.ts` to `'/REPO_NAME/'` (replace `REPO_NAME`) or set `VITE_BASE` at build time. If you publish to a user/organization page (https://username.github.io), no base change is required.
   - For a manual build locally: run `npm run build` then serve the `dist` folder (or use `npm run preview`).

   If you want me to also configure a deploy via Netlify or Vercel, tell me which provider you prefer and I'll add the necessary files or instructions.
