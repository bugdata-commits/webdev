

## Bugdata information architecture and signup intent — 2026-12-01

Use the existing static GitHub Pages shell and visual language. Reduce the primary navigation on every public page to five destinations: Services (`solutions.html`), Systems (`ai-automation.html`), Shop (`shop.html`), Process (`process.html`) and Client Support (`support.html`). Keep account, cart and page-specific calls to action as utilities rather than primary sections.

Services is the commercial digital-work layer: three digital-marketing tiers (Foundation, Momentum and Scale), content creation, video creation and editing, websites, applications, hosting, penetration testing, security audits, research, consultation and bug fixing. Systems is the operational layer: AI employees, chatbots, ChatGPT-style assistants, connected workflows, controls, human oversight and measurable business value. Shop is reserved for physical products and printed goods. Process explains distinct product, service and system pathways from brief through delivery and support.

Signup intent is persisted in the active Supabase project (`maadakjelhkbqgkbwxsy`) through `public.signup_activity`. The table constrains `category` to `product`, `course`, `service` or `system` and `action` to `signup`, `interest`, `purchase` or `course_registration`. Browser roles have insert-only access; there is no public read policy. Client account signups store the selected intent in auth metadata and the tracking table. Course account creation and course registration-interest actions are recorded as `course` events with the selected course in JSON metadata.

The existing visual style remains the design movement: dark teal operational interfaces with mint signal accents, restrained glass surfaces, editorial section rhythm and direct, scope-aware copy. The brand voice stays practical and honest: explain what is being made, what is measured and what must be confirmed before payment; avoid guaranteed growth, security or income claims.
