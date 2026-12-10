# GistME

GistME is a voice-first AI companion and digital-access platform.

## Initial foundation
- Expo React Native mobile application.
- Voice-first Communicate screen with a glowing assistant orb.
- Separate Chat mode.
- Bottom navigation: Communicate, Promote, Download, Account.
- Appwrite project configuration and a dedicated GistME Core TablesDB schema.

## Run locally
1. Install Node.js and the Expo tooling.
2. Run `npm install`.
3. Run `npx expo start`.
4. Open with Expo Go or an Android development build.

## Backend
Appwrite endpoint: `https://nyc.cloud.appwrite.io/v1`
Project ID: `6b1aae58003e3f98611e`
Database ID: `gistme_core`

The app uses public project identifiers only. Never put an Appwrite API key, payment secret, AI provider key, or other server secret in the mobile app.

## Current limitations
The voice interface is a UI foundation. Live speech recognition, speech synthesis, AI responses, payments, remote browser sessions, cloud Android, and advertiser integrations require secure backend services, provider credentials, policy checks, and testing. No payment or paid cloud session is activated in this starter.
