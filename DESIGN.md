# Bugdata brand-led design system

## Brand foundation
The current Bugdata Investments logo is a dark teal hexagonal mark with a bright aqua outline and a violet growth/pen motif. The site should use those visible brand cues rather than defaulting to generic green-and-cream technology styling.

## Core palette
- Deep teal: `#123D40` — hero, footer, dark sections and primary text on light surfaces.
- Teal: `#205A5D` — secondary dark surfaces and supporting elements.
- Aqua: `#59E4D1` — primary brand accent, key CTA fill on dark surfaces, focus indicators and small highlights.
- Violet: `#7145B8` — restrained secondary accent for small marks and visual details.
- Cool paper: `#F4FAF9` — primary page background.
- Pale aqua: `#E4F5F2` — soft section and card backgrounds.
- Ink: `#183638` — body and heading text.
- Muted: `#5B7475` — supporting text.
- Border: `#D6E8E5` — dividers and component borders.

The hex values are visual matches to the supplied logo asset and should be treated as the working digital palette.

## Typography
- Manrope for navigation, body copy and high-impact sans-serif headings.
- DM Serif Display for selected expressive phrases, project titles and editorial emphasis.
- Use short line lengths, clear hierarchy and generous spacing. Keep headings responsive and avoid clipping at narrow widths.

## Homepage hero
- Full-width deep-teal brand field with a soft aqua glow, not a narrow boxed panel.
- Clear promise: “Make your business run better.”
- Explain the practical offer in plain language: websites, connected workflows and automation that reduce repetitive work.
- Primary action: “Find your next improvement”; secondary action: “See what we’ve built”.
- Use the existing natural-light Zimbabwean small-business photograph. Do not replace it with generic AI imagery, fake dashboards or text baked into images.
- Add a restrained image caption and a small explanatory card; no invented performance figures or client claims.
- Stack copy, image and card cleanly on tablet/mobile.

## Navigation and interaction
- Use the complete Bugdata logo as one lockup; avoid repeating the brand name beside a logo that already contains it.
- Keep Solutions, Our work, Pricing, Resources and About as the primary navigation.
- Keep account, cart and support secondary; preserve existing routes and functionality.
- Maintain a visible focus state, keyboard access, readable contrast, touch-friendly buttons and reduced-motion support.
- On mobile, keep the menu scrollable within the viewport and avoid horizontal overflow.

## Shared components
- Buttons: minimum 52px height, 7px radius, aqua primary action on dark surfaces, deep-teal primary action on light surfaces.
- Cards: cool white/paper surfaces, pale-aqua borders and restrained lift.
- Dark sections: deep teal with warm-white text and aqua accents.
- Violet is a secondary brand cue, not a competing primary colour.
- Forms: clear labels, comfortable input padding, visible focus and single-column mobile layout.

## Accessibility and motion
- Keep text/background contrast at or above WCAG AA for normal text.
- Respect `prefers-reduced-motion`.
- Use visible keyboard focus, meaningful alt text and clear interactive labels.
- Do not rely on colour alone to communicate status.

## Implementation notes
- Global editorial styling lives in `client/src/editorial.css`, imported by `client/src/main.tsx`.
- The homepage hero is authored in `client/src/pages/Home.tsx`.
- Header and footer brand lockups live in `client/src/components/Site.tsx`.
- Preserve existing services, work, pricing, resources, account, cart, support, event, contact and legacy static routes.
