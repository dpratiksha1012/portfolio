# Portfolio — Pratiksha Dhole, AI Engineer

A dark-themed, dashboard-style portfolio home page built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Still pending (replace before treating this as final)

- `app/data.ts` → `profile.socials.linkedin` is `"#"` — add the real LinkedIn URL.
- `app/data.ts` → `profile.resumeUrl` is `"#"` — add a link to a hosted resume PDF once ready.
- `app/components/Hero.tsx` — the hero currently shows decorative neural-network art in place of a portrait photo. Swap in a `next/image` with your photo when ready (see the `TODO` comment in that file).
- Project statuses, reusable-component statuses, and the "coming soon" About/Blogs sections should be updated as real pages and content are built (see the full blueprint doc for the planned multi-page structure: About, Projects, Case Studies, Skills, Learning Lab, Components, Blogs, Certifications, Contact).

## Editing content

All the text on the site (name, bio, projects, skills, learning topics, reusable components, blog topic ideas, contact info) lives in one place:

```
app/data.ts
```

Open that file and update values as real details are confirmed. The page sections (`app/components/*`) read from it automatically — no need to touch the components for content changes.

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
