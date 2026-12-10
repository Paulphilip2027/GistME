# GistME

GistME is a voice-first AI companion and digital-access platform.

## Initial foundation
- Expo React Native mobile application.
- Voice-first Communicate screen with a glowing assistant orb.
- Separate Chat mode.
- Bottom navigation: Communicate, Promote, Download, Account.
- Appwrite project configuration and a dedicated GistME Core TablesDB schema.
- Cloudflare Worker API foundation with health/status routes.
- Typed mobile API client in `src/services/gistmeApi.ts`.

## Run locally
1. Install Node.js and the Expo tooling.
2. Run `npm install`.
3. Run `npx expo start`.
4. Open with Expo Go or an Android development build.

## Backend configuration
- Appwrite endpoint: `https://nyc.cloud.appwrite.io/v1`
- Appwrite project ID: `6b1aae58003e3f98611e`
- Appwrite database ID: `gistme_core`
- Cloudflare API base URL: `https://gistme-api.paulochochephilip2027.workers.dev`
- Public status endpoint: `/api/status`
- Health endpoint: `/health`

The mobile API helper currently reads the public status endpoint only. It does not authenticate users, send private data, create remote sessions, or process payments.

## Security
The GitHub repository is intentionally public. Only public client identifiers belong in the mobile app. Never commit Appwrite API keys, AI provider keys, payment secrets, passwords, signing keys, or private customer data. Privileged operations must run on a trusted server after authentication and authorization are implemented.

Appwrite tables currently have no client permissions configured. Keep them closed until authentication and per-user row security have been designed and tested.

## Current limitations
The voice interface is a UI foundation. Live speech recognition, speech synthesis, AI responses, authentication, payments, remote browser sessions, cloud Android, and advertiser integrations are not yet connected. No payment or paid cloud session is activated in this starter.

Global Access must check provider terms, country eligibility, account requirements and device support. It must not falsify identity, GPS, residency or financial eligibility. Downloads must come from authorised sources.


## Browser preview

Open the live GistME browser preview at https://gistme-api.paulochochephilip2027.workers.dev/. The API health endpoint remains available at `/health`, and the API status endpoint at `/api/status`. This is a UI preview; live AI voice, authentication, payments, and remote access are not connected yet.


## Trial and access policy
The separate 7-day download trial and one-month apps/websites trial schema is documented in [docs/trials-and-entitlements.md](docs/trials-and-entitlements.md). The Appwrite profile fields are provisioned, but trial enforcement, authentication and payment settlement are not live yet.
