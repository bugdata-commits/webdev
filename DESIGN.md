# Bugdata editorial design system

## Direction
A premium editorial identity for a practical business-improvement company serving Zimbabwean businesses. The interface should feel calm, confident, human and useful—not like a generic AI product dashboard.

## Design tokens
- Paper: `#F5F2E9` — primary page background.
- Ink: `#172C25` — primary text.
- Forest: `#173C30` — navigation actions, dark sections and footer.
- Forest secondary: `#244D3D` — supporting dark surfaces.
- Sage: `#DCE5D8` — quiet section backgrounds.
- Lime: `#D5E98B` — restrained accent and high-contrast action on dark backgrounds.
- Muted text: `#65746B`.
- Borders: `#D9DED3`.
- Display serif: DM Serif Display, used for selected expressive phrases and editorial card headings.
- Sans: Manrope with DM Sans fallback, used for navigation, body copy and strong display headlines.

## Layout
- Desktop content width: approximately 1,280px, with 40px minimum outer gutters.
- Mobile content gutters: 18px.
- Use generous vertical section spacing and asymmetric editorial grids.
- Keep the homepage hero in a two-column layout on desktop and stack copy before imagery on mobile.
- Use restrained square corners rather than pill-shaped UI everywhere.
- Keep primary navigation to Solutions, Our work, Pricing, Resources and About; account, cart and support remain secondary.

## Components
- Buttons: square-cornered, minimum 52px height, forest primary and outlined secondary.
- Cards: paper/white surfaces, fine sage borders, restrained hover lift and shadow.
- Eyebrows: compact uppercase labels with generous tracking.
- Hero photography: authentic small-business environments, documentary feel, natural light, no fake UI or embedded text.
- Dark editorial sections: forest backgrounds with warm-white copy and lime accents.
- Forms: clear labels, generous input padding, visible focus states and mobile single-column layout.

## Motion and accessibility
- Keep hover motion subtle and short.
- Respect `prefers-reduced-motion`.
- Provide visible keyboard focus indicators.
- Maintain readable text contrast and responsive layouts.

## Image direction
Prefer genuine Bugdata/client imagery. Use people, workspaces, products and real operating environments. Avoid robot imagery, synthetic dashboards, fake performance metrics, text baked into photography and watermarks.

## Implementation notes
The source of truth for global editorial styling is `client/src/editorial.css`, imported from `client/src/main.tsx`. Existing application routes, forms, shop, account, support, event and legacy static assets must remain functional.
