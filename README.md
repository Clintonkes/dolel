# Dolel LLC

Marketing site for **Dolel LLC**, a lawn care company at 4817 Harlow Blvd, Jacksonville, FL 32210 (Westside). Phone (904) 520-1018, email dolelllc@proton.me. Domain: https://dolelllc.com.

- **Frontend**: React 18, Vite, React Router, Tailwind, react-helmet-async and lucide-react, in `src/`. Deployed to GitHub Pages by `.github/workflows/frontend.yml` on every push to `main`.
- **Backend (optional)**: FastAPI and SQLAlchemy, in `backend/`. Stores quote requests and contact messages and sends emails. Deployable to Render from `render.yaml` and the `Dockerfile`. The site works without it (see Forms).

Repository: https://github.com/Clintonkes/dolel

## Design system

| | |
| --- | --- |
| Identity | Westside Jacksonville after dark: live oaks, river tannin and late Florida sun. Dark premium, not green-and-white |
| Palette | Canvas `#F6F2EA` · Ink `#1E2140` · Lagoon `#0A6A62` · Sand `#ECE4D4` · **Marigold `#F4B63F`** (the bold accent, never used as text on light backgrounds). Every text pairing passes WCAG AA |
| Type | Montserrat (display and body) |
| Layout | Light editorial bento · sticky ink top navigation with a "More" menu on desktop, sticky top bar and full-screen menu on mobile · bento hero · leaf shapes (top-left and bottom-right corners rounded) |
| Motif | The leaf: in the logo, tags, list markers, the `.fronds` pattern, avatars, the loader and the 404 |
| Logo | A lagoon leaf with veins and a small marigold leaf: `src/components/Logo.jsx`, `public/favicon.svg` |

## Where things live

| What | File |
| --- | --- |
| Business details, colours, fonts, nav, hours, service areas, socials, trust signals, form settings, deploy paths | `src/config/site.js` (Tailwind and Vite read it too) |
| Services (cards and `/services/:slug` pages) | `src/data/services.js` |
| Photos, gallery, process, values, team, credentials, testimonials, FAQ | `src/data/content.js` |
| Blog posts | `src/data/posts.js` (metadata) and `src/data/postBodies.jsx` (article text) |
| Form submission (the single submit function) | `src/lib/submitForm.js` |
| Design tokens and component classes (`.leaf`, `.btn-*`, `.fronds`, `.tag`, `.field`) | `tailwind.config.js`, `src/index.css` |

## Before launch: placeholders to replace

Everything below shows a dashed **Placeholder** chip on the site or is written in [brackets]:

- **Office hours** (`site.hours`, `site.hoursPlaceholder`), filled in as a starting point
- **Trust signals**: license and insurance, re-cut guarantee, years in business, star rating (`site.trust`)
- **Reviews**: six placeholder cards on `/testimonials` and the home page. Replace with real, verified reviews only
- **About**: founding year, owner paragraph, team names and bios, credentials
- **FAQ and Terms**: contract and notice period, payment methods, guarantee terms, whether fertilizer or weed treatments are offered
- **Social links**: add URLs in `site.socials`
- **Legal pages**: have them reviewed before launch

Photos are verified Pexels images used as representative photography until Dolel job photos are available; captions say so. Plan prices are deliberately not published: `/pricing` explains how quotes work.

## Routes

`/`, `/about`, `/services`, `/services/:slug` (6 services), `/pricing`, `/gallery`, `/service-areas`, `/testimonials`, `/faq`, `/blog`, `/blog/:slug` (2 posts), `/quote`, `/contact`, `/privacy`, `/terms`, and a custom 404. `sitemap.xml` and `robots.txt` are generated at build time from `routes` in `src/config/site.js`.

## Forms

Both forms validate in the browser, show a loading state and finish on a success screen. They go through `submitForm()` in `src/lib/submitForm.js`:

- **`VITE_API_URL` not set**: placeholder mode. The function waits about a second and resolves successfully. Nothing is stored or sent.
- **`VITE_API_URL` set**: the quote wizard posts to `/api/bookings` and the contact form to `/api/contacts`. Wizard answers without a dedicated column (property type, grass, condition, access, dogs, sprinklers, start, contact preference) are written into `notes`.

Note: the local `.env` sets `VITE_API_URL=http://localhost:8000`, so local builds expect the backend to be running. Build with `VITE_API_URL= npm run build` to use placeholder mode.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build && npm run preview   # http://localhost:4173
```

`vite preview` cannot load nested routes such as `/services/sod-installation` directly, because assets use relative URLs; open them from the home page, or as `/?/services/sod-installation` the way GitHub Pages serves them.

Backend:

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
ADMIN_PASSWORD=devpass123 uvicorn main:app --reload   # http://localhost:8000/docs
```

## Deploying

### Frontend (GitHub Pages, works on github.io and a custom domain)

1. Repo → Settings → Pages → Source: **GitHub Actions**.
2. Repo → Settings → Secrets and variables → Actions → **Variables** (both optional):
   - `VITE_API_URL` = the Render backend URL, e.g. `https://dolel-backend.onrender.com`. Leave unset for placeholder mode
   - `CUSTOM_DOMAIN` overrides the default `dolelllc.com` used for canonical URLs, Open Graph, sitemap and `CNAME`
3. Push to `main`.

Until the domain is connected the site is served at `https://clintonkes.github.io/dolel/`. One build works there and at a domain root: the router base is detected at runtime (`src/lib/paths.js`), assets use relative URLs (`base: './'`), and `public/404.html` plus the script at the end of `index.html` restore deep links. If you rename the repo, update `site.deploy` and `REPO` in `public/404.html`.

To connect `dolelllc.com`, add DNS records at the registrar:
- `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www`: `clintonkes.github.io`

Then Settings → Pages → **Custom domain** → `dolelllc.com`, and tick **Enforce HTTPS** once the certificate is issued.

### Backend (Render, optional)

Render → New → Blueprint → pick this repo; it creates `dolel-backend` from `render.yaml`. Set `DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_EMAIL` (defaults to dolelllc@proton.me), and optionally `RESEND_API_KEY`/`EMAIL_FROM`. `https://clintonkes.github.io`, `https://dolelllc.com` and `https://www.dolelllc.com` are already allowed for CORS; add any others via `CORS_ORIGINS`.
