# GistME

GistME is a voice-first AI companion and digital-access platform being built by Royalty Tech.

## Current foundation
- Expo React Native application with Communicate, Promote, Download and Account navigation.
- Chat mode connected to the GistME Cloudflare Worker AI endpoint.
- Appwrite email/password account registration, sign-in, current-user session and sign-out in the mobile app.
- Private `wallet_accounts` schema with one unique account per user; no public write permissions.
- Appwrite web platform registered for the browser preview.
- Account screen with profile details, wallet-state display and proposed subscription plans.
- Cloudflare Worker AI binding for conversational replies.
- Existing health and status endpoints preserved.

## Live browser preview
https://gistme-api.paulochochephilip2027.workers.dev/

The preview provides an AI chat experience and an Appwrite account screen. Browser account creation/sign-in depends on Appwrite SDK loading and the registered web platform. Test it with your own email; do not send passwords or OTPs in ChatGPT.

## Mobile app
1. Install Node.js and Expo tooling.
2. Run `npm install`.
3. Run `npx expo start`.
4. Open with Expo Go or an Android development build.

## Backend configuration
- Appwrite endpoint: `https://nyc.cloud.appwrite.io/v1`
- Appwrite project ID: `6b1aae58003e3f98611e`
- Appwrite database ID: `gistme_core`
- Cloudflare API base URL: `https://gistme-api.paulochochephilip2027.workers.dev`
- Health endpoint: `/health`
- Status endpoint: `/api/status`
- AI chat endpoint: `POST /api/chat`

## Security
The repository is public. Only public client identifiers belong in the mobile app. Never commit Appwrite API keys, AI provider keys, payment secrets, passwords, signing keys or private customer data. Appwrite database tables remain closed to public writes. Wallet and ledger changes must be performed by trusted server-side code after authentication and authorization are implemented.

## Current limitations
- AI chat has been deployed using Cloudflare Workers AI, but an end-to-end live inference test from the public preview is still pending.
- Voice capture, speech recognition and spoken AI replies are not connected.
- Music generation and photorealistic live-action video generation are not connected.
- The video studio must use realistic human actors, distinct culturally appropriate characters and consistent face/skin/hair/clothing across scenes; no anime/cartoon default.
- Wallet UI is a foundation only. No real balance, deposits, withdrawals or payment settlement are active.
- Download subscriptions and apps/websites access are not yet enforced by a payment provider.
- Remote browser, cloud Android and advertiser integrations are not connected.

## Pricing rules recorded
- Downloads: first 7 days free, then subscription only: NGN 500 weekly, NGN 1,500 monthly, NGN 18,000 yearly. No separate NGN 50 per-download fee.
- Apps/websites access: first month free, then the proposed same weekly/monthly/yearly prices. The apps/websites and downloads trials remain separate pending a final decision about whether one subscription should unlock both.
- Ordinary AI companion chat is intended to remain free.

See [docs/trials-and-entitlements.md](docs/trials-and-entitlements.md) for the subscription and security requirements.
