# Shivam Shaw — Portfolio

Personal portfolio at **https://mrshivamshaw.vercel.app** — Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Motion, MDX.

## Develop

```bash
npm install
cp .env.example .env.local   # fill in what you need (all optional)
npm run dev                  # http://localhost:3000
npm run build                # production build (lint + typecheck)
```

## Editing content

Everything lives in data files — no layout code changes needed:

| What | File |
| --- | --- |
| Name, bio, socials, stack, marquee | `src/data/site.ts` |
| Experience & education | `src/data/experience.ts` |
| Projects / case studies (`/work/[slug]`) | `src/data/projects.ts` — set `draft: false` when complete |
| Freelance sites & testimonials | `src/data/freelance.ts` — set `placeholder: false` on real entries |
| Blog posts (`/blog/[slug]`) | `content/blog/*.mdx` — `draft: true` posts are `noindex` and excluded from RSS/sitemap |
| Resume | `public/resume.pdf` |
| Images | `public/images/...` |

## Integrations (env vars)

- **Contact form** — `RESEND_API_KEY`, `CONTACT_TO_EMAIL` ([resend.com](https://resend.com)). Without it the form asks visitors to email directly.
- **GitHub stats** — `GITHUB_TOKEN` (optional; adds yearly contribution count + higher rate limit).
- **Spotify now playing** — `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`:
  1. Create an app at developer.spotify.com, add redirect URI `http://127.0.0.1:3000/callback`.
  2. Open `https://accounts.spotify.com/authorize?client_id=CLIENT_ID&response_type=code&redirect_uri=http://127.0.0.1:3000/callback&scope=user-read-currently-playing%20user-read-recently-played`
  3. Copy the `code` from the redirected URL, then exchange it:
     `curl -X POST -u CLIENT_ID:CLIENT_SECRET -d grant_type=authorization_code -d code=CODE -d redirect_uri=http://127.0.0.1:3000/callback https://accounts.spotify.com/api/token`
  4. Save the `refresh_token`.
- **LeetCode** — username in `src/data/site.ts` (`handles.leetcode`), no key required.

## SEO

Server-rendered pages, per-page metadata & canonicals, generated OG image, `sitemap.xml`, `robots.txt`, `rss.xml`, web manifest, and JSON-LD (`Person`, `WebSite`, `CreativeWork`, `BlogPosting`).
