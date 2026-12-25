# BugData editorial design system

## Direction
Premium editorial for a Zimbabwean business-improvement company: warm paper surfaces, forest-green anchors, expressive serif display typography, restrained sans-serif utility type, authentic local-business imagery, generous whitespace and purposeful asymmetry.

## Tokens
- Paper: #f4f1e9; secondary paper: #ebe8de; white: #fff.
- Ink: #202b25; muted text: #68746b.
- Forest: #173d32; secondary forest: #245544; sage: #a8bda8; lime accent: #d1e69a.
- Lines: #d8d8cb.
- Display: DM Serif Display; interface/body: DM Sans.
- Content width: 1280px; desktop page gutters 44px; mobile gutters 20px.
- Controls: 2px radius, minimum 50px high, clear focus ring.

## Layout and components
- Sticky translucent header; primary navigation: Solutions, Our work, Pricing, Resources, About. Keep Account and Shop controls accessible; Support remains in the mobile/secondary navigation. Event remains discoverable in the announcement ribbon and its dedicated route.
- Hero: asymmetric copy/photo split, large editorial headline, short outcome-led copy, one primary enquiry CTA and one proof/portfolio CTA.
- Content sections alternate warm paper, white and pale sage surfaces; use generous vertical rhythm and clear section introductions.
- Service cards: three equal columns on desktop, one column on mobile, restrained hover lift.
- Portfolio cards: real project imagery, short descriptions and clear external project links.
- Resource preview: one clear destination to the resource hub.
- Contact: compact enquiry path, legible labels, visible focus states.
- Footer: forest background, grouped navigation, telephone and WhatsApp contact.

## Responsive and accessibility
- At 760px, stack hero and section grids; collapse navigation into an accessible menu and retain secondary links.
- Respect prefers-reduced-motion, maintain keyboard focus visibility, use semantic heading hierarchy and descriptive image alt text.
- Preserve existing React routes, legacy static shop/account paths and the GitHub Pages root deployment.
- Avoid decorative animation that delays reading or interaction.

## Evidence and research
- Existing BugData site and source: https://bugdata.co.zw/ and https://github.com/bugdata-commits/webdev
- Current brand assets and live hero imagery retained from the repository.
- 2026 editorial direction informed by human-centred design, expressive typography, authentic imagery and purposeful motion (Accent Design Group: https://accentdesign.co.uk/articles/the-intentional-website-trends/).
- Performance and accessibility remain design requirements; Google Core Web Vitals guidance: https://developers.google.com/search/docs/appearance/core-web-vitals
- Mobile-first content parity and responsive behaviour: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
