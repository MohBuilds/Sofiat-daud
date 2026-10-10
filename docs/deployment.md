# Deployment

The site is hosted on **Vercel**. Pushing to `main` builds and deploys it; pull requests get preview deployments.

## Project settings

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Build command | `npm run build` (default) |
| Install command | `npm ci` or the default |
| Output directory | default (`.next`) |
| Node.js version | **24.x**, matching `engines` in `package.json` and `.nvmrc`. If the dashboard shows a version mismatch warning, set Project Settings → Build and Deployment → Node.js Version to 24.x |

There is no `vercel.json`: headers and redirects live in `next.config.ts`.

## Environment variable

| Name | Value | Where |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.sofiatdaud.online` | Vercel → Settings → Environment Variables → **Production** |

It is already set for Production. It is optional (Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is a fallback) but recommended: it makes the canonical link, the absolute social-card image URLs, `robots.txt` and `sitemap.xml` use the real domain. See [`.env.example`](../.env.example) and `src/lib/site-url.ts`.

## Domain and DNS

The domain is `sofiatdaud.online`, registered at Domain.com.

1. In Vercel → project → Settings → **Domains**, add `www.sofiatdaud.online` and `sofiatdaud.online`. Make `www` the primary and set the root to **redirect to `www`** (a 308).
2. In Domain.com → Manage Advanced DNS Records, remove the parking records (`A` pointing at `208.91.197.27`) and add the records **Vercel displays** for the project:

| Type | Name | Value |
| --- | --- | --- |
| `CNAME` | `www` | the value shown by Vercel, of the form `<id>.vercel-dns-017.com` |
| `A` | `@` | the value shown by Vercel (`76.76.21.21` is the long-standing address and still works) |

3. Click **Refresh** next to each domain in Vercel. A green "Valid Configuration" means it is live; HTTPS is issued automatically. DNS changes can take from minutes to a few hours.

Leave any other records (for example email `MX`) untouched.

## Release flow

```bash
npm run check          # lint + type-check + production build
git push origin main   # triggers the Vercel deployment
```

CI (`.github/workflows/ci.yml`) runs the same three checks on every push to `main` and on pull requests.

## Post-deploy checklist

Run through this on the deployed URL, on a laptop and a phone:

- [ ] Page loads over HTTPS; `sofiatdaud.online` redirects to `www.sofiatdaud.online`
- [ ] Both CV buttons download the right PDFs; `/resume.pdf` redirects to the research CV
- [ ] Hero, Fieldwork photograph, chapter photographs and the Contact portrait all render
- [ ] "Play clip" starts the outreach video; the poster shows no app interface
- [ ] The dissertation row opens and closes (click and keyboard)
- [ ] Theme toggle switches to dark and the choice survives a reload
- [ ] Mobile menu opens, traps focus, closes with Escape
- [ ] Browser tab shows the new favicon (hard-refresh if an old icon lingers)
- [ ] Paste the URL into a link previewer (LinkedIn, WhatsApp) and check the title and image
- [ ] `/robots.txt` and `/sitemap.xml` list the production domain

## Rollback

Vercel → Deployments → pick the last good deployment → **Promote to Production** (or "Instant Rollback"). Then fix forward in Git.

## Troubleshooting

- **A deploy does not start after a push**: check Settings → Git that the project is connected to the right repository and that the Vercel GitHub app can access it.
- **An image looks stale after replacing it**: use a new file name (see [assets.md](assets.md)).
- **A build fails on fonts**: Bricolage Grotesque is fetched from Google Fonts at build time; retry, as it is almost always a transient network error.
