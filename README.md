# Juan Diego Diaz Photo

Concert photography portfolio. Astro (static), plain CSS, a little vanilla JS. Hosted on Netlify (free), with Netlify Forms for the contact form.

## Run it locally

Requires Node 22+.

```bash
npm install
npm run dev        # http://localhost:4321, live reload
npm run build      # production build into dist/
npm run preview    # serve the production build
```

The contact form only works once deployed on Netlify. Locally it shows the "something went wrong" message, which is expected.

## Where to edit things

| What | File |
|---|---|
| Name, turnaround, email, Instagram, WhatsApp, SEO text, "Recently shot" list | `src/data/site.ts` |
| Gallery photos (one line per photo) | `src/data/photos.ts` |
| Hero, about photo and their alt text | bottom of `src/data/photos.ts` (`pagePhotos`) |
| Testimonials | `src/data/testimonials.ts` |
| Domain (sitemap, canonical, social cards) | `SITE_URL` in `astro.config.mjs` |
| Accent colour and other design tokens | top of `src/styles/global.css` (`--accent`) |
| Section copy (services, about) | `src/components/Services.astro`, `src/components/About.astro` |

### Adding a photo

1. Export at about 2400px on the long side (JPG at quality 85 or so is fine; Astro creates AVIF/WebP in every size).
2. Drop it in `src/assets/photos/`.
3. Add one line to `src/data/photos.ts`:
   ```ts
   { file: 'my-show.jpg', alt: 'Singer crowd-surfing at the end of the set', category: 'live', featured: true, layout: 'tall', event: 'Band at Venue', date: '2026-12-01' },
   ```
   `layout: 'wide'` = 16:9 and spans two columns; `'tall'` = 4:5. Categories: `live`, `crowd`, `backstage`, `portraits`.

The build stops with a clear message if a file name is wrong or alt text is missing.

### Replacing the hero / about photo

Overwrite `src/assets/photos/hero-desktop.jpg` (landscape, about 16:9, at least 2400px wide), `hero-mobile.jpg` (portrait, about 2:3, at least 1290px wide) and `about-pit.jpg` (4:5). The hero desktop photo is also used for the social share card (cropped to 1200×630, so keep the subject centred).

Delete the `placeholder-*.jpg` files once your own photos are in (and remove their lines from `photos.ts`). `npm run placeholders` regenerates any that are missing.

## Deploy to Netlify

### Option A: from GitHub (recommended, redeploys on every push)

1. Push this folder to a GitHub repository.
2. Go to app.netlify.com → **Add new project → Import an existing project → GitHub**, pick the repo.
3. Netlify reads `netlify.toml`, so build command (`npm run build`) and publish directory (`dist`) are already filled in. Click **Deploy**.
4. **Turn on form detection:** Project configuration → **Forms** → **Enable form detection**, then trigger a redeploy (Deploys → Trigger deploy → Deploy site). The form is called `contact`.
5. **Get emailed for every inquiry:** Project configuration → Forms → **Form notifications** → Add notification → Email notification → your address, form `contact`.
6. Submit a test inquiry on the live site and check it shows under **Forms** (and in your inbox; check spam the first time).

### Option B: drag and drop (no GitHub)

Run `npm run build`, then drag the `dist/` folder onto app.netlify.com/drop. Then do steps 4 to 6 above. You'll repeat the drag and drop for every update, so Option A is easier long term.

### Connect a custom domain

1. Buy the domain (Namecheap, Cloudflare, Porkbun, or Netlify itself).
2. In Netlify: **Domain management → Add a domain** → enter it (e.g. `yourname.com`) → Verify → Add.
3. Point DNS at Netlify, one of two ways:
   - **Easiest: Netlify DNS.** Choose "Set up Netlify DNS"; Netlify shows 4 nameservers (`dns1.p0X.nsone.net` …). At your registrar, replace the nameservers with those. Takes minutes to a few hours.
   - **Keep DNS at your registrar.** Add a `CNAME` record for `www` → `your-site-name.netlify.app`, and for the bare domain an `ALIAS`/`ANAME` record → `apex-loadbalancer.netlify.com` (or, if your registrar has no ALIAS, an `A` record → `75.2.60.5`).
4. HTTPS: Netlify issues a free Let's Encrypt certificate automatically once DNS resolves (Domain management → HTTPS → "Verify DNS configuration" if it's slow).
5. Set your primary domain (www or bare), then **update `SITE_URL` in `astro.config.mjs`** to the final URL and push, so the sitemap, canonical link and social previews use it.
6. Optional: submit `https://yourdomain.com/sitemap-index.xml` in Google Search Console.

## Notes

- Fonts (Anton, Inter; SIL Open Font License) are self-hosted from `src/assets/fonts/`, so no request goes to Google.
- Gallery filters update the URL (`/?filter=live`), so you can send someone a link straight to one category.
- Without JavaScript the form still works: Netlify shows `/thanks/` after submitting.
