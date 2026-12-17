# YOVECT LINK database snapshot

This is a read-only snapshot of the existing Supabase schema inspected on 17 December 2026. It documents the live project; it is not a migration and should not be applied as SQL.

Project ref: `odlxbzwnpveywmzbjvnr`

## Tables

| Table | Main purpose | Important fields |
|---|---|---|
| `yovect_link_profiles` | User display preferences | `user_id`, `display_name`, `preferred_language`, timestamps |
| `yovect_link_short_links` | User-owned short URLs | `id`, `user_id`, `slug`, `destination_url`, `title`, `is_active`, `expires_at`, timestamps |
| `yovect_link_visit_events` | Recorded raw link opens | `id`, `short_link_id`, `visited_at`, `country_code`, `referrer_host`, `device_type`, `is_verified`, `event_key` |
| `yovect_link_earnings_ledger` | Future provider-reconciled earnings ledger | `user_id`, `short_link_id`, `visit_event_id`, `amount`, `currency`, `status`, `source_reference` |
| `yovect_link_payout_methods` | Future payout method records | `user_id`, `method`, `display_label`, `details_ciphertext`, `verified_at` |
| `yovect_link_payout_requests` | Future payout requests | `user_id`, `payout_method_id`, `amount`, `currency`, `status`, timestamps |
| `yovect_link_abuse_flags` | Abuse-review records | `user_id`, `short_link_id`, `reason_code`, `risk_score`, `details` |
| `yovect_link_audit_logs` | Administrative audit history | `actor_user_id`, `action`, `target_type`, `target_id`, `metadata` |

## Observed constraints and indexes

- Short-link slugs are unique and constrained to 4–32 ASCII letters, digits, underscores, or hyphens.
- Destination URLs are constrained to start with HTTP or HTTPS.
- Visit `event_key` is unique; visit events are indexed by short-link and descending visit time.
- Visit device type is constrained to `mobile`, `desktop`, `tablet`, or `unknown`.
- Risk scores are constrained to 0–100.
- Earnings amounts must be non-negative; statuses are constrained to the listed ledger states.
- Payout request amounts must be positive; payout statuses are constrained to the listed request states.
- Payout method values currently allow only `vodafone_cash`, `instapay`, and `paypal`. USDT/Tether is not currently allowed by the database constraint.
- Earnings and payout currency constraints currently allow only `USD`.

## Row Level Security

RLS is enabled on all eight `yovect_link_*` tables inspected. RLS is not forced at the table level.

Policies observed:
- Profiles: authenticated users can read and update their own profile.
- Short links: authenticated users can read, insert, update, and delete only rows matching their own `user_id`.
- Earnings ledger: authenticated users can read only their own rows.
- Payout methods: authenticated users can read only their own rows.
- Payout requests: authenticated users can read only their own rows.
- Visit events, abuse flags, and audit logs had no end-user policies in the inspected policy listing; treat these as server-controlled tables. The Edge Function uses server-side credentials where needed.

## Important operational limits

- Raw link opens are not qualified ad impressions and must not be written to the earnings ledger as payable traffic without an authoritative ad-provider reconciliation flow.
- There is no active advertising provider or live payout workflow.
- Do not add a payout method or change the currency constraint without designing, reviewing, and testing the complete secure payment workflow.
- Do not alter any non-`yovect_link_*` tables; this Supabase project is shared with other YOVECT services.
- Review RLS policies after every schema change. Never expose the Supabase service-role key to the browser.
