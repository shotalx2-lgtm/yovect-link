# YOVECT LINK

Arabic-first, responsive link management platform for creating short URLs, managing them, and viewing recorded link-open analytics.

## Source of truth

- GitHub repository: `shotalx2-lgtm/yovect-link`
- Production branch: `main`
- Vercel project: `yovect-link-platform`
- Supabase project: `odlxbzwnpveywmzbjvnr`

The older Vercel project named `yovect-link` is separate and is not the deployment target for this repository.

## Stack

- Static HTML, CSS, and JavaScript frontend
- Supabase Auth for email/password accounts, verification, sign-in, and password recovery
- Supabase Postgres with Row Level Security
- Supabase Edge Function: `yovect-link-api`
- Vercel static hosting and rewrite for short links: `/s/:slug`
- QR generation in the browser

## Main files

- `index.html`: public landing page, sign-in and registration dialogs, authenticated dashboard, and link editor
- `assets/styles.css`: responsive design system, light and dark themes
- `assets/app.js`: Supabase client, auth, dashboard, links, analytics, demo mode, and UI behavior
- `assets/logo.svg`: YOVECT LINK brand mark
- `redirect.html`, `assets/redirect.css`, `assets/redirect.js`: short-link redirect experience
- `privacy.html`, `terms.html`, `assets/legal.js`: bilingual privacy policy and terms pages
- `supabase/functions/yovect-link-api/index.ts`: source snapshot of the currently deployed API function

## Implemented frontend features

- Arabic RTL and English LTR interface
- Responsive public landing page and authenticated dashboard
- Bright blue, white, dark ink, and yellow brand palette
- Light, dark, and follow-system appearance preferences
- Email/password registration, sign-in, sign-out, verification, and password recovery
- Create short links with optional custom slug, title, and expiration
- List, search, copy, QR download, edit title/expiration, pause, resume, and delete links
- Seven-day visit chart and summary counters using server-recorded link opens
- Per-link analytics: lifetime opens, seven-day trend, device types, and referring hosts (latest 10,000 events sampled)
- Isolated interactive demo mode at `/?demo=1`; demo changes stay in memory and are not saved to real accounts
- Bilingual privacy and terms pages

## Backend behavior

The deployed `yovect-link-api` function currently supports:

- Public short-link resolution and visit-event insertion
- Authenticated link listing, creation, update, and deletion
- Authenticated visit totals, seven-day analytics, and per-link analytics grouped by device/referrer/country

The Edge Function validates the user token server-side. Its service-role key is read only from Supabase server-side environment variables and must never be added to browser code or committed to GitHub.

The file under `supabase/functions` is the source-controlled API function and is currently deployed as version 6. Future edits to that file still require a separate reviewed deployment to Supabase.

## Earnings and payouts — not active

A verified advertising provider and qualified-visit reconciliation are not connected. The site therefore does not calculate or display simulated balances, and no real payout requests are enabled. Raw link opens are not ad impressions or payable traffic.

Vodafone Cash, InstaPay, PayPal, and USDT/Tether are shown only as planned payout channels. Payment collection and payout processing must remain disabled until a compliant provider, secure server-side workflow, fraud review, and operational approval are in place.

## Security and release checklist

- Keep Supabase service-role/secret keys in Supabase server-side secrets only.
- Keep Row Level Security enabled on all `yovect_link_*` tables and verify ownership policies before changing schema.
- Confirm Supabase Auth redirect URLs and email delivery for the production domains.
- Review Vercel deployment protection and public-domain access before inviting external users.
- Supabase reported that leaked-password protection is disabled; review and enable it in the Supabase Auth settings after checking the project's configuration.
- Test signup, email confirmation, sign-in, password recovery, link create/edit/pause/resume/delete, QR generation, redirect, and analytics on the production domain.
- Do not treat the demo dataset as real customer or traffic data.

## Deployment

The `yovect-link-platform` Vercel project is connected to this repository and deploys from `main`. Static frontend changes deploy automatically after pushes. Supabase schema or Edge Function changes are separate operations and must be reviewed and deployed explicitly.

The current privacy and terms pages describe the platform as implemented today. They should be reviewed for applicable local laws before the service is opened to the public.
