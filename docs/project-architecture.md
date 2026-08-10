# Architecture

`app/page.tsx` renders the invitation. `components/invitation.tsx` owns the motion flow and `components/rsvp-modal.tsx` submits to `app/api/rsvp/route.ts`. Supabase stores RSVPs. `/admin` reads RSVP data using authenticated browser access and database RLS.
