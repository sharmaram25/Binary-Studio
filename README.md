# Binary Studio

Website for [Binary Studio](https://binary-studio.netlify.app), a founder-led web design and development studio.

Built with Next.js (App Router) and Tailwind CSS 4, exported as a fully static site and hosted on Netlify.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
npm run lint
npm run typecheck
npm run images   # regenerate photos, screenshots and social previews (Node 22.18+)
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/site.ts` | Studio name, tagline, email, founder links, headline stats, the main call to action |
| `src/lib/how-we-work.ts` | Commitments, process steps and what affects the price |
| `src/lib/faqs.ts` | Questions and answers (`onHome` also shows them on the home page) |
| `src/lib/projects.ts` | Case studies. Add an entry and its page at `/work/<slug>` is generated automatically |
| `src/lib/services.ts` | Services and the tools list |
| `src/app/globals.css` | Design tokens (colours, fonts) and shared component styles |
| `assets/work/` | Source screenshots (16:9, 1800px wide or more). The site serves resized copies from `public/work/` |
| `assets/apps/<slug>/` | Phone screens for the studio’s own apps. The site serves resized copies from `public/apps/` |
| `assets/founder/portrait.jpg` | Founder photo. The site serves resized copies from `public/founder/`, including the avatar crop set in `scripts/images.mjs`. Remove location data before committing a new one |

### Adding a case study

1. Save a clean screenshot to `assets/work/<slug>.webp` (or `.png`), at least 1800px wide, with no browser frame.
2. Add an entry to `projects` in `src/lib/projects.ts`. Set `tone` to a colour from the site, and `imageRatio` to the screenshot's width divided by its height.
3. Run `npm run images` and commit the files it writes.

The first client project in the list is the featured one on the home page. The work index, sitemap and next-project links update themselves.

Only set `link` when the site it points to works. Check these links now and then: a broken one costs more trust than no link.

### Adding to the showcase

Entries with `showcase` instead of `client` appear under “What you could get”. They are demos or the studio's own apps, and the site labels them that way. Never present one as client work. Set `kind` to `own app` or `own demo` for things the studio made itself, and `demo` for confidential client work shown under a placeholder name. For a phone app, save portrait screenshots with sample data to `assets/apps/<slug>/<screen>.webp`, list them under `screens` (cards show the first three), then run `npm run images`.

### App downloads

Each app's `download.href` in `src/lib/projects.ts` points straight at its newest installer, so a new release appears on the site without a change here. Keep the file names the same between releases, or the buttons stop working. Only release builds signed with the app's own key.

## Contact form

Delivery is handled in `src/lib/submit-enquiry.ts` and tries two routes in order:

1. **[Netlify Forms](https://docs.netlify.com/forms/setup/)** (primary). Netlify detects the form in `public/__forms.html` at deploy time, and the live form posts to that file. Submissions appear in the Netlify dashboard with spam filtering.
2. **[FormSubmit](https://formsubmit.co)** (fallback). If Netlify Forms isn't available (local development, or form detection switched off), the enquiry is emailed straight to the studio inbox.

If both fail, the visitor sees an error with a pre-filled email link, and nothing they typed is lost. A draft is also kept in the browser tab, so looking at another page halfway through is safe.

To add or rename a field, change `src/components/contact-form.tsx`, `src/lib/submit-enquiry.ts` **and** `public/__forms.html`. Netlify only records fields listed in that last file. If you start collecting something new, update `src/app/privacy/page.tsx` too.

### One-time setup

**Netlify** (after the first deploy):

1. Site configuration → **Forms** → **Enable form detection**, then redeploy. New sites have this off by default.
2. Confirm `project-enquiry` appears under **Forms**.
3. Forms → **Form notifications** → add an email notification to the studio inbox.

**FormSubmit:** the first submission that goes through it sends an activation email to the studio inbox. Click the link once; every submission after that is delivered.

## Deploying

Let Netlify build from Git. Avoid dragging a folder built on Windows into Netlify: Next.js writes its page-prefetch files with different names there, so moving between pages is slower and logs 404s.

Security headers, including the content security policy, are in `public/_headers`. Any third-party script (analytics, chat, a booking widget) has to be added to that policy or the browser will block it.
