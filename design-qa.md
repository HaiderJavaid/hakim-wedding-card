# RSVP page design QA

**Comparison target**

- Source visual truth: `outputs/rsvp-preview.png` (1280 x 720, existing RSVP modal).
- Implementation: `output/playwright/rsvp-step-one-live.png` (860 x 1704 pixels; 430 x 852 CSS px at DPR 2).
- Full-view comparison: `output/playwright/rsvp-visual-comparison.png`.
- Focused interaction state: `output/playwright/rsvp-step-three-live.png` (message step).
- State: first RSVP step. The source is a desktop modal, while the implementation is intentionally a standalone mobile page with a different first question, as requested.

**Findings**

- No actionable P0, P1, or P2 findings remain.
- Intentional deviation: the dark modal backdrop and attendance choice were removed. The replacement is the requested full-page, name-and-pax-first experience.

**Required fidelity surfaces**

- Fonts and typography: retained the existing serif display treatment with uppercase sans-serif labels; input and action type is larger for legibility.
- Spacing and layout rhythm: 430px invitation card is preserved on desktop; the first step was moved higher after the first comparison to avoid excessive empty space.
- Colors and visual tokens: ivory paper, muted ink, gold progress/action color, thin gold frame, and existing botanical imagery match the invitation language.
- Image quality and asset fidelity: uses supplied PNG botanical assets only; no placeholder or hand-drawn substitute assets.
- Copy and content: concise Malay labels match the requested sequence and distinguish the optional message step.
- Accessibility: native labelled controls, large 59px controls, visible focus styling, validation alerts, back navigation, and reduced-motion handling are present.
- Responsiveness: mobile 430 x 852 CSS px and desktop 1280 x 900 completed without document overflow or clipped controls.

**Comparison history**

1. Initial mobile comparison found a P2 vertical-rhythm issue: the first step was centered too low, leaving a large non-functional area above the form. Fixed by top-aligning the card with responsive padding and increasing field/action label sizes.
2. Final comparison used `output/playwright/rsvp-visual-comparison.png`. The card, gold frame, ivory/gold palette, type hierarchy, controls, and real botanical assets are visually coherent with the supplied RSVP reference; no P0-P2 issues remain.

**Implementation checklist**

- [x] Three-step animated flow works: name/pax → phone → optional message.
- [x] Required name and phone validation works.
- [x] Invitation CTAs navigate to `/rsvp`.
- [x] Mobile and desktop browser evidence captured.
- [x] Browser console checked: zero warnings/errors.
- [ ] Configure Supabase credentials and run a real cloud write (external setup required).

**Follow-up polish**

- No P3 items required before handoff.

final result: passed
