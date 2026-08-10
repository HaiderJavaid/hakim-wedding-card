# Decisions

- Stack: Next.js 16, Framer Motion, GSAP, Supabase, GitHub, Netlify.
- Motion: CSS/SVG and raster botanical backdrop; no WebGL for mobile reliability.
- Botanical decoration: use the generated rear branch assets as small, fully framed strings for content panels; keep the hero's larger layered flowers separate. Panel strings reveal by horizontal slide/stagger, with a subtle wobble composed independently from the slide transform.
- Hero isolation: the approved post-envelope hero parallax sequence remains unchanged; only the content-panel decoration layer is allowed to bleed beyond the inner card frame.
- Envelope timing: the flap opens first, holds for 1 second, then the shared `.envelope-entrance` transform zooms the envelope and seal together so their alignment cannot drift.
- Couple artwork: the supplied illustration is chroma-keyed to transparent PNG and rendered below the names section, preserving the original artwork while removing the white background.
- Botanical orientation: each source is paired with the edge it was generated for (`rear-left` on the left, `rear-right` on the right); animation enters from that same outside edge, preventing the prior mirrored/inverted feel.
- Botanical opacity: panel and envelope florals remain near-opaque so their natural color/texture reads like the reference screenshots; depth comes from scale, bleed, and shadow rather than low alpha.
- RSVP reuse: selected panels reuse the RSVP page's `botanical-mid-left` edge bouquet as a single extra accent, keeping additional greenery limited rather than turning every panel into a bouquet.
- Envelope motion: use one CSS flap animation plus one delayed parent zoom; the flap keeps its back face visible so the open state reads clearly, and the parent delay is exactly 1s.
- Transition handoff: switch from the opening stage to the hero at 2.6s so the hero can begin rendering before the envelope fade completes, avoiding a perceived blank/data-processing pause.
- Envelope botanical sequencing: the envelope entrance owns the first 1.45s; botanical images start at 1.58s and stagger by .24s with an explicit opacity gate, so no greenery is visible before the envelope arrives.
- Hero safe area: keep the approved full layered parallax geometry, timing, and camera pull-out unchanged; center the high-z title and move only the middle-left botanical slightly outward to clear the copy. Content heading families use an editorial serif fallback stack while preserving panel heights.
- Bottom navigation: use lightweight inline SVG icons for RSVP, WhatsApp, and Map so the controls stay sharp without adding an icon dependency.
- RSVP: public `/rsvp` page; name and pax first, phone contact second, optional message third. A submitted RSVP implicitly records `hadir`; phone remains the deduplication key.
- Admin: Supabase email/password plus `admin_users` allowlist, checked by a security-definer `is_rsvp_admin()` function so the allowlist table stays private under RLS.
- Realtime: only authenticated allowlisted admins can subscribe to the `rsvps` table; publication is enabled by `db/schema.sql`.
