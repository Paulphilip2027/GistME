# GistME trials and subscriptions

This document records the current product rules. It does not claim payment settlement or entitlement enforcement is live.

## Download subscription
- The first 7 days of the download feature are free, beginning when the signed-in user first activates it.
- After the free period, eligible downloads require an active subscription.
- Plans: NGN 500 weekly, NGN 1,500 monthly, NGN 18,000 yearly.
- There is no separate NGN 50 per-download fee under the subscription-only model.
- Search, previews and failed downloads do not consume a download entitlement.

## Apps and websites access
- The first month of eligible apps/websites access is free, beginning when the user first activates the feature.
- Proposed plans: NGN 500 weekly, NGN 1,500 monthly, NGN 18,000 yearly.
- The apps/websites access trial is separate from the 7-day downloads trial.
- The download and apps/websites subscriptions are shown separately pending confirmation of whether one plan should unlock both.

## AI companion
- Ordinary AI companion chat, supportive conversation, learning and life-planning features are intended to remain free.
- AI voice, video generation, music generation, payments and remote access are not represented as live unless a provider is integrated and tested.

## Appwrite schema
Database: `gistme_core`; profile table: `user_profiles`.
The profile table includes nullable download and apps trial timestamps, apps access status, and apps paid-through timestamp. The `wallet_accounts` table now stores one private account per user (`user_id`, `balance_minor`, `currency`, `status`, timestamps) with a unique user index and row security enabled. It has no public permissions. The `wallet_ledger` table is prepared for transaction records and also remains closed to public writes. No wallet rows or money movements have been created.

## Security and payment requirements
1. Authenticate users through Appwrite Account.
2. Record trial activation and entitlement state on the server, using trusted server time.
3. Keep wallet and ledger writes server-side; never allow client balance edits.
4. Verify payment callbacks server-side before activating subscriptions.
5. Use idempotent payment references and prevent duplicate settlements.
6. Do not store provider secrets in the public GitHub repository or mobile app.
7. Do not activate automatic renewal or deductions without clear user consent.

## Current status
- Appwrite project and core schema exist.
- GistME web preview is registered as an Appwrite web platform.
- A Cloudflare Worker AI chat endpoint has been deployed; live inference still requires an end-to-end runtime test.
- Mobile email/password authentication and chat client code are being added.
- Wallet UI can show a not-yet-funded balance state; no real wallet deposits, withdrawals, or payment settlements are active.
- Payment provider integration, subscription enforcement, voice, music/video generation, remote browser and cloud Android remain unconnected.
