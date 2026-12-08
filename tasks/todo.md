# ORVION Industries Website Recreation

## Approved scope

- Use Carbon's public site as a visual/structural reference, while keeping ORVION branding, original copy, and original CSS/React product visuals.
- Implement the core routes: Home, About, Pricing, Self-hosted, Developers, and Contact/Sales.
- Preserve the reference's dark industrial SaaS style, mint accent, display typography, responsive behavior, navigation, and restrained motion.
- Do not reuse Carbon's marks, customer proof, screenshots, or verbatim marketing copy. Avoid unverified prices, API guarantees, company claims, and social links.

## Work plan

- [x] Inspect the reference pages and record its design system in `tasks/reference-design-system.md`.
- [x] Confirm route scope and original ORVION content with the user.
- [x] Integrate the homepage and core page routes using React Router.
- [x] Add responsive shared navigation, animated developer menu, mobile menu, and persisted light/dark theme control.
- [x] Implement the core pages, working pricing tabs, FAQs, contact form UI, and reusable CSS/React product previews.
- [x] Update brand spelling, package identity, metadata, manifest, and mark asset to ORVION.
- [x] Keep integration and dashboard previews explicitly illustrative rather than presenting unsupported APIs or live data.
- [x] Run final build/tests and verify responsive layouts and route interactions.

## Review

- `npm test -- --reporter=dot`: passed (7 tests).
- `npm run build`: passed.
- Browser checks: no horizontal overflow at 320, 375, 600, 768, 1024, or 1440px; requested routes render and `/self-hosted` redirects to `/self-hosting`.
- Mobile menu, pricing tabs, theme toggle, API operation/language selection, social icon destinations/new-tab behavior, API documentation links, and `/sales` redirect verified.
- The source repository URL and official contact inbox remain unset; their links/actions stay inactive until confirmed.

Status: supplied homepage content and pending-information handling have been implemented and verified.

## Requested content refresh

- [x] Update the homepage copy and section order to reflect all supplied content in original ORVION wording rather than Carbon's verbatim marketing copy.
- [x] Add the ten-stage Engineering-to-Accounting flow and revised configure-to-order, execution, quality, multi-entity, and self-hosted sections.
- [x] Expand the product suite to ERP, MRP, MES, QMS, and CMMS, including ERP capabilities.
- [x] Build an interactive API operation/language example and grouped textual integration lists, without copying third-party marks.
- [x] Refresh the closing CTA and four-column footer; retain requested labels and clearly identify destinations/attribution still awaiting user details.
- [x] Run tests, build, and desktop/mobile browser checks after the copy refresh.

## Pending business information and route completion

- [x] Add centralized route and external-link configuration, including the official homepage, inactive source-repository URL, and social destinations.
- [x] Add `/signup`, `/docs/api`, `/docs/mcp`, and `/self-hosting` routes with clean placeholder content where needed; preserve `/self-hosted` as a compatibility route.
- [x] Replace the unverified testimonial with neutral trust copy while preserving its section layout.
- [x] Add visible LinkedIn, X, and GitHub footer icons linking to the configured homepage in a new tab.
- [x] Verify routes, link behavior, testimonial content, responsive layout, tests, and production build.
