# Supernova LLC

Marketing site for **Supernova LLC**, a lawn care and landscaping company at 7501 Godfrey St Apt 301, Gainesville, Virginia 20155 (western Prince William County). Phone (571) 247-5677.

- **Frontend**: React 18, Vite, React Router, Tailwind and react-helmet-async, in `src/`. Deployed to GitHub Pages by `.github/workflows/frontend.yml` on every push to `main`.
- **Backend**: FastAPI and SQLAlchemy, in `backend/`. Stores estimate requests and contact messages and sends emails. Deployable to Render from `render.yaml` and the `Dockerfile`.

Repository: https://github.com/Clintonkes/supernova

## Design system

| | |
| --- | --- |
| Identity | Estate groundskeeping for the Virginia Piedmont: bright, calm, premium |
| Palette | White `#FFFFFF` · Ash `#ECEBE6` · Graphite `#2C2D2A` · Stone `#6B6A64` · **Lemon `#F5E04A`** (the bold accent) |
| Type | Fraunces (display serif) + Plus Jakarta Sans (body) |
| Layout | Minimal luxury on white and ash · split nav with centred logo · framed full-bleed hero · soft shapes (pill buttons, rounded panels) |
| Motif | The nova: a lemon star and halo on labels, dividers, bullets, page openings, the loader and the logo |
| Logo | Lemon disc with a graphite eight-ray nova, wordmark “Supernova LLC”: `src/components/Logo.jsx`, `public/favicon.svg` |

## Where things live

| What | File |
| --- | --- |
| Business details, colours, fonts, nav, hours, service areas, trust signals, form settings, deploy paths | `src/config/site.js` (Tailwind and Vite read it too) |
| Services (cards and `/services/:slug` pages) | `src/data/services.js` |
| Photos, gallery, process, FAQ, team, credentials, pricing, journal posts | `src/data/content.js` |
| Form submission (the single submit function) | `src/lib/submitForm.js` |

## Before launch: placeholders to replace

Everything below is marked with a dashed **Placeholder** chip on the site:

- **Email address**: none was supplied. `site.email` is `hello@supernovallc.com` with `emailPlaceholder: true`. Set the real address and flip the flag (it is then also added to the JSON-LD). Set `ADMIN_EMAIL` on the backend too.
- **Trust signals**: insurance, workmanship guarantee terms, years in business, star rating (`site.trust`)
- **Team** names, roles, bios and photos; **credentials** (`content.js`)
- **Company story** details on `/about`
- **Legal pages**: have them reviewed before launch

Photos are verified Pexels images used as representative photography until Supernova job photos are available. Maintenance plan prices are deliberately not published; the pricing page explains how quotes work.

## Routes

`/`, `/about`, `/services`, `/services/:slug` (7 services), `/pricing`, `/gallery`, `/service-areas`, `/faq`, `/blog`, `/blog/:slug` (2 posts), `/quote`, `/contact`, `/privacy`, `/terms`, and a custom 404. `sitemap.xml` and `robots.txt` are generated at build time from `routes` in `src/config/site.js`.

## Forms

Both forms validate in the browser, show a loading state and finish on a success screen. They go through `submitForm()` in `src/lib/submitForm.js`:

- **`VITE_API_URL` set**: the estimate wizard posts to `/api/bookings` and the contact form to `/api/contacts` on the FastAPI backend. Wizard answers that have no dedicated column (property type, condition, hardscape details, mulch, budget, HOA, preferred contact) are written into `notes`.
- **`VITE_API_URL` not set**: placeholder mode. The function waits about a second and resolves successfully. Nothing is stored or sent.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build && npm run preview   # http://localhost:4173
```

Backend (needed when `.env` sets `VITE_API_URL=http://localhost:8000`):

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
ADMIN_PASSWORD=devpass123 uvicorn main:app --reload   # http://localhost:8000/docs
```

## Deploying

### Frontend (GitHub Pages, works on github.io and a custom domain)

1. Repo → Settings → Pages → Source: **GitHub Actions**.
2. Repo → Settings → Secrets and variables → Actions → **Variables**:
   - `VITE_API_URL` = the Render backend URL, e.g. `https://supernova-backend.onrender.com`
   - `CUSTOM_DOMAIN` = e.g. `supernovallc.com` (optional; sets canonical URLs, Open Graph, sitemap and writes `CNAME`)
3. Push to `main`.

Without a custom domain the site is served at `https://clintonkes.github.io/supernova/`. One build works there and at a domain root: the router base is detected at runtime (`src/lib/paths.js`), assets use relative URLs (`base: './'`), and `public/404.html` + the script at the end of `index.html` restore deep links. If you rename the repo, update `site.deploy` and `REPO` in `public/404.html`.

For a custom domain, add DNS records at the registrar:
- `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www`: `clintonkes.github.io`

Then Settings → Pages → **Custom domain**, and tick **Enforce HTTPS** once the certificate is issued.

### Backend (Render)

Render → New → Blueprint → pick this repo; it creates `supernova-backend` from `render.yaml`. Set `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optionally `RESEND_API_KEY`/`EMAIL_FROM`. `https://clintonkes.github.io` is already allowed for CORS; once the custom domain is live, add it via `CORS_ORIGINS` (e.g. `https://supernovallc.com,https://www.supernovallc.com`).
