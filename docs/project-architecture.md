# Architecture

`app/page.tsx` renders the invitation. `components/invitation.tsx` owns the motion flow and `components/rsvp-page.tsx` writes RSVP records to Firebase Firestore. `/admin` reads RSVP data through Firebase Authentication and Firestore rules.
