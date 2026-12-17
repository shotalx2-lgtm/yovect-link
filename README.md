# YOVECT LINK

A responsive Arabic-first / English link management platform built on Supabase Auth, RLS-protected Postgres, Supabase Edge Functions, and Vercel.

## Stack
- Static HTML/CSS/JavaScript frontend
- Supabase Auth (email + password, verification, password recovery)
- Existing `yovect-link-api` Edge Function for authenticated link creation, listing, deletion and analytics
- Existing `yovect_link_*` tables with Row Level Security
- Vercel rewrite for short links: `/s/:slug`

## Deploy
Import this repository into Vercel and deploy from `main`. Add the production origin to the Supabase Edge Function CORS allowlist. Keep Supabase secret/service-role keys only in Supabase server-side secrets; never add them to this repository.

## Environment / public config
The browser uses only the Supabase project URL and publishable key in `assets/app.js`. These are public client identifiers; access is constrained by Supabase Auth and RLS.

## Implemented
- Arabic RTL and English LTR
- Responsive landing page and dashboard
- Email/password signup, login, logout, reset flow
- Short link creation, list, copy, delete, and QR generation
- Seven-day analytics from the existing API
- Account preferences and light/dark theme
- Redirect resolution and visit logging through the existing Edge Function

## Not yet activated
- Verified advertising provider and qualified-visit accounting
- Real earnings, payout processing, and payout administration
- Background abuse review / admin operations
- SMTP throughput improvements and email-delivery verification

The earnings UI must not display simulated revenue. Raw link opens are not ad impressions or payable traffic.
