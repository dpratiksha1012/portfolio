# Portfolio

A personal portfolio site built with Next.js, TypeScript, and Tailwind CSS.

## Editing content

All the text on the site (name, bio, skills, projects, experience, contact info) lives in one place:

```
app/data.ts
```

Open that file and replace the placeholder values with your own. The page sections (`app/components/*`) read from it automatically — no need to touch the components for content changes.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it. The page hot-reloads as you edit.

## Deploy for free (Vercel)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub, and import the repo.
3. Keep the default settings (Vercel auto-detects Next.js) and click **Deploy**.
4. Your site goes live at a free `your-project.vercel.app` URL. Every push to `main` redeploys automatically.
5. (Optional) Add a custom domain later under Project Settings → Domains.
