# Swetha — Portfolio

Personal portfolio for Swetha, Software Engineer (Backend / Full Stack).
Built with **Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React**.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

## Edit content

All text, links, skills and projects live in **`src/data/portfolio.ts`** — components read from it.

| What | Where |
| --- | --- |
| Resume PDF | put your file at **`public/resume.pdf`** (the download buttons pick it up automatically) |
| Phone number | `profile.phone` / `profile.phoneHref` in `src/data/portfolio.ts` |
| Live demo link | add `live: "https://…"` to a project — the "Live demo" button only shows when set |

## Structure

```
src/
  app/            layout (metadata/SEO), page, globals.css, icon.svg, opengraph-image, robots, sitemap
  components/
    layout/       Navbar, Footer, MotionProvider
    sections/     Hero, About, Experience, Skills, Projects, Education, Contact, ContactForm
    ui/           Reveal, SectionHeading, ResumeButton, Marquee, ProjectVisual, icons, CurrentYear
  data/           portfolio.ts — all content
  hooks/          useActiveSection (nav highlight)
  lib/            site URL, cn helper
public/           resume.pdf goes here
```

## Deploy free on Vercel (Hobby plan)

1. Create an empty repository on GitHub (e.g. `swetha-portfolio`), then push:
   ```bash
   git add -A
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/Swetha-hub123/swetha-portfolio.git
   git push -u origin main
   ```
2. Go to <https://vercel.com>, sign up with **Continue with GitHub** and choose the **Hobby** (free) plan.
3. **Add New… → Project**, import the `swetha-portfolio` repository. Vercel detects Next.js; keep the defaults and click **Deploy**.
4. After ~1 minute you get a URL like `https://swetha-portfolio.vercel.app`. Every later `git push` redeploys automatically.
5. Optional: **Settings → Domains** to rename the `*.vercel.app` subdomain or attach a custom domain. If you use a custom domain, add the environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain` (Settings → Environment Variables) so canonical and Open Graph URLs use it.
