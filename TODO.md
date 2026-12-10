

## Bugdata information architecture and intent tracking — 2026-12-01

- [x] Reduce the public primary navigation to Services, Systems, Shop, Process and Client support across the current public page shells while preserving account/cart utilities and active-page states.
- [x] Move content creation, video creation and video editing out of Shop and represent them as Services; keep Shop focused on physical products such as business cards, ID cards, holders, signage and printed goods.
- [x] Expand Services with three digital-marketing tiers, web/digital delivery, creative production, penetration testing, security audits, research, consultation and maintenance.
- [x] Reframe Systems around AI employees, chatbots, ChatGPT-style assistants, connected workflows, human oversight and practical business value.
- [x] Revise Process to distinguish product, service and system engagements from brief through scope, production/build, hand-off and Client Support.
- [x] Add `public.signup_activity` to the active Supabase project with constrained product/course/service/system categories, action types, indexes, RLS and insert-only browser access.
- [x] Add client signup intent selection and persist the selected category in Supabase Auth metadata and signup activity records.
- [x] Record student account creation and course registration interest with category `course`, the selected course and the authenticated user where available.
- [x] Commit the completed changes and push them to `origin/main`; verify the published GitHub Pages/custom-domain response.

## Hero and intro scroll refinement — 2026-12-10

- [x] Reduce the excess dark space at the bottom of the mobile hero, below the three service labels.
- [x] Keep the services section in its existing two-cards-above, third-full-width layout; do not turn it into a horizontal carousel.
- [x] Add a visible, continuous, reduced-motion-aware text ticker inside the green-marked “A better way to work” section, and place the time/money, sales, admin and PR systems messaging there.
