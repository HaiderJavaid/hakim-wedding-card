# Walimatulurus Hakim & Farhana

Mobile-first Next.js wedding invitation with animated opening, a guided RSVP page, and protected Firebase admin dashboard.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

## Enable Firebase RSVP

1. In Firebase Console, enable **Authentication → Email/Password** and create `hakim@hakim-wedding-rsvp.firebaseapp.com` with the agreed admin password.
2. Create the default **Cloud Firestore** database in Production mode.
3. Authenticate the Firebase CLI, then run `npx firebase-tools deploy --only firestore --project hakim-wedding-rsvp` to publish [`firebase/firestore.rules`](firebase/firestore.rules).

The public Firebase web configuration is in [`lib/firebase.ts`](lib/firebase.ts). Firestore rules keep the guest list admin-only.

Read [`docs/HANDOFF.yaml`](docs/HANDOFF.yaml) first for current setup and release state.
