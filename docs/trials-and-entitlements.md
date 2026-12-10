# GistME trials and access entitlements

This document records the agreed product rules and the Appwrite schema foundation. It is not a claim that trial enforcement or payment processing is live.

## Product rules

- Eligible downloads: first 7 days free, beginning when a signed-in user first activates the download feature.
- After that trial: NGN 50 for each successful eligible download.
- A user must see the price and explicitly approve each charge.
- Search, previews, and failed downloads are never charged.
- Apps and websites access: first month free, beginning when the user first activates that feature; then NGN 1,500 per month.
- The two trials are independent. Apps/websites Premium does not include AI companion chat.
- Do not assume the apps/websites subscription includes downloads. Download fees remain separate.
- No automatic deductions or renewals without explicit user consent.

## Appwrite profile fields

Database: `gistme_core`  
Table: `user_profiles`

| Field | Type | Purpose |
|---|---|---|
| `download_trial_started_at` | nullable datetime | Server-recorded first activation of the 7-day download trial |
| `apps_trial_started_at` | nullable datetime | Server-recorded first activation of the separate one-month apps/websites trial |
| `apps_access_status` | enum | `inactive`, `trial`, `active`, `expired`, `cancelled` |
| `apps_access_paid_through` | nullable datetime | End of a paid apps/websites access period |

All four fields have been created and verified as available in Appwrite.

The existing `wallet_ledger` table includes user ID, transaction type, amount in minor currency units, currency, status, provider reference and creation time. It is not yet connected to a payment provider.

## Required server-side enforcement before launch

1. Authenticate the user with Appwrite Account.
2. Use trusted server time; never trust a device clock or client-supplied trial dates.
3. Start each trial only once, on the first authenticated activation of its feature.
4. Use atomic, idempotent operations for paid download settlement so retries cannot charge twice.
5. Charge only after the provider confirms a successful completed download, with the user's prior explicit approval.
6. Keep wallet and ledger writes server-only. Do not grant public table permissions or expose an Appwrite API key in the app or public repository.
7. Verify payment callbacks server-side before marking a subscription active.
8. Keep downloads and app/web access as separate entitlements.

## Current status

The Appwrite schema fields are present. Authentication, server-side trial activation/checking, idempotent charge settlement, payment-provider integration and entitlement enforcement are **not connected yet**. The public Cloudflare status endpoint currently reports authentication, payments, voice, music/video generation and remote access as not configured/not connected/not enabled. Do not represent this foundation as a production billing system.
