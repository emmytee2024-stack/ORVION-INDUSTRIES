# Reference Design Audit

**Reference:** https://carbon.ms/  
**Inspected:** 2026-12-05  
**Status:** Reference audit complete; the approved core route scope is implemented with original ORVION content and visuals.

This document records the reference's visual structure and interaction patterns without transcribing its marketing copy. The latest project brief specifies **ORVION INDUSTRIES** as the brand.

## Brand and asset constraints

- The reference's brand-assets page explicitly restricts use of its marks to representing its own company. Do not copy or modify its logo or wordmark.
- Customer marks, testimonial portrait, screenshots, illustrations, and video are also not included in this project unless separate reuse permission is established.
- Recreate product imagery with original CSS/React dashboard compositions and an original ORVION mark. Keep customer proof truthful; do not fabricate customer logos or testimonials.

## Visual system observed

### Color and themes

| Token | Dark theme | Light theme |
| --- | --- | --- |
| Page background | `hsl(173 32% 4.1%)` (rendered `rgb(7, 14, 13)`) | `hsl(0 0% 100%)` |
| Primary text | `hsl(0 0% 98%)` (rendered `rgb(250, 250, 250)`) | `hsl(240 10% 3.9%)` |
| Border | `hsl(173 3.7% 15.9%)` (rendered `rgb(39, 42, 42)`) | `hsl(240 5.9% 90%)` |
| Muted surface | `hsl(173 20% 13.6%)` | `hsl(240 4.8% 95.9%)` |
| Bright accent | `rgb(38, 247, 188)` / `#26f7bc` | Accent varies with theme |

The default view is dark. A theme control switches to a light palette. Most sections stay on the page background, with a deliberate bright/inverted section for contrast.

### Typography

- Body/UI: Archivo with Geist Variable/system fallbacks.
- Display headings: Hedvig Letters Serif.
- Code and compact utility labels: Geist Mono Variable.
- At 1440px, the hero heading measures about 89px, weight 400, line-height 1.06, tracking `-0.025em`; its size is fluid and measured about 44px at a 390px viewport.
- Section headings use fluid ranges: H2 approximately 34–62px at desktop, H3 approximately 28–42px. They use the display serif, regular weight and tight line-height.
- Body text is compact sans-serif with generous line spacing; navigation and metadata are small and restrained.

### Layout and components

- Sticky translucent header: 64px at desktop and 60px on mobile, with backdrop blur; desktop navigation collapses to a menu button at mobile widths.
- Centered content uses a 1360px maximum width with 24–28px gutters.
- Hero is centered with a small outlined announcement pill, oversized two-line display headline, green emphasis, short supporting copy and adjacent primary/secondary CTAs. A silent looping assembly video anchors the product visual below.
- Sections are separated by fine borders and use substantial vertical padding (roughly 7–8rem on desktop). Product showcases alternate text and large app imagery rather than relying on icon cards.
- Surfaces are flat and precise: thin neutral borders, mostly 2px control radii, limited shadows, near-black green backgrounds and mint highlights.
- Primary and secondary buttons are compact; hover changes opacity/border/tint and press scales slightly. Transitions are short and subtle.
- Footer uses a brand/social/status area and grouped company, product and legal links.

## Homepage structure observed

1. Hero, primary actions, and animated assembly/product visual.
2. Repeating customer-logo strip.
3. Customer testimonial.
4. End-to-end manufacturing workflow diagram.
5. Product feature showcases: configuration/BOM, production execution, quality/traceability, and multi-site operations.
6. Contrasting deployment/self-hosted section.
7. Unified product suite overview (ERP, MRP, MES, QMS, and maintenance).
8. Interactive API/workflow demonstration with selectable operations and code/output panes.
9. Integration ecosystem/logo strip.
10. Closing CTA, divider, and shared footer.

## Asset inventory and content templates

- The homepage loads two theme-specific looping hero-video variants and roughly twenty unique image sources, spanning the reference identity, customer marks, a testimonial portrait, product screenshots, and a compliance mark. Inline SVGs provide most interface icons.
- The reference exposes downloadable marks, but its own brand-assets page prohibits using those marks for another identity. None of these media files are copied into ORVION.
- Article detail pages use a long-form reading layout with one primary heading, multiple nested headings, in-article anchor links, related-article links, author imagery, and the shared navigation/footer.
- Comparison detail pages use a summary hero, compact proof/stat row, feature comparison table, editorial sections, and a CTA.
- Legal and policy routes are long-form text pages and require ORVION-approved legal content rather than transplanted source terms.

## Interactions and responsive behavior

- Sticky nav, animated Developers dropdown, theme toggle, and animated mobile navigation.
- Pricing page has Cloud/Self-hosted tabs that swap three plan cards.
- Product screenshots can be expanded; interactive API operation and language controls update the example panes.
- Self-hosted page contains expandable FAQ items and interactive deployment/product visuals.
- The hero media loops silently. Scroll reveals and hover/press transitions are restrained.
- Checked at 1440, 1024, 768, and 390px. The reference reports no horizontal overflow; header height changes from 64px desktop to 60px mobile, and the large display typography scales down fluidly. Mobile uses a menu panel and stacked layouts rather than a compressed desktop nav.

## Site map and page families inspected

- Core marketing: `/`, `/about`, `/pricing`, `/self-hosted`, `/developers`, `/compare`, `/contact`, `/careers`.
- Content families: `/learn` and many long-form articles; `/compare` and multiple competitor comparison pages.
- Other pages: brand-assets page, legal pages, role-specific career pages, and the external sales scheduler.
- Documentation, learning tools, product sign-up, source hosting, and scheduling also link to separate external services.

The public sitemap contains substantially more than the homepage: multiple marketing pages, comparison pages, a large learning/article archive, job pages, and legal pages. This implementation covers the approved core routes and leaves article archives, job details, comparison pages, and legal routes out of scope until ORVION-approved content is available.

## Implementation guardrails

- Match the measured layout, type, color, spacing, responsive behavior, and interactions; do not copy source marketing prose, logos, customer marks, photos, screenshots, or videos.
- Use original ORVION wording and CSS-rendered product demonstrations. Do not present invented customer proof, pricing, API behavior, roles, or legal terms as facts.
- The contact mailto destination needs ORVION confirmation before production launch. Pricing, company facts, job openings, API claims, and legal content need ORVION-approved source material.
- A React Router route structure is appropriate if the approved scope includes multiple first-party pages. External product/docs services should remain links unless separately commissioned.
