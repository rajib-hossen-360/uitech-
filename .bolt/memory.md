# Project memory

## Product intent & audience

- Clone of a "Gadgman"-style e‑commerce tech storefront, built from reference images (structure as source of truth).
- Single-page storefront flow: header/nav → hero promos → product rails → editorial cards → brand strip → service footer.
- Target: shoppers on desktop primarily, but must degrade gracefully to tablet/mobile.
- Stack: Next.js, TypeScript, Tailwind, Node.js frontend; shadcn/ui, Lucide icons (per `.bolt/prompt` conventions).

## Brand personality & voice

- Tech-retail, commerce-forward: navy, polished, promotional but not cluttered.
- Voice implied by UI: deal-driven, trust-building (ratings, stock states, service promises).

## Visual design & UX direction

- Navy commerce header with search, account, and basket controls; hamburger menu on mobile.
- Large visual hero promos with slide controls (carousel-like).
- Product collections as horizontal/curated rails; category filtering, search, sale badges, ratings, stock indicators.
- Interactive basket drawer with add-to-basket feedback (toast/state change).
- Editorial blog cards, brand logo strip, service-promise footer (shipping/support style).
- Imagery: Pexels stock photos for products and lifestyle visuals.
- Responsive: fluid font sizes and layouts across desktop/tablet/mobile; web view is the priority.
- Prefer single polished page composition over multiple routed pages (so far).

## Decisions, constraints & rationale

- Reference image structure treated as authoritative layout spec.
- Interactive features (search, filtering, cart drawer, mobile menu) implemented client-side even in single-page build.
- No extra UI/icon packages beyond template defaults (per `.bolt/prompt`).

## Open questions & assumptions

- Only one page built so far; product detail, checkout, and other routes not yet requested/confirmed.
- "Gadgman" is treated as a design reference/inspiration, not necessarily a real brand to copy verbatim (branding/naming may need confirmation).
- Exact colors/typography inferred from reference images; no explicit brand tokens provided.
- Cart is UI-only so far; no backend commerce logic (Node.js backend role undefined).
- Accessibility specifics beyond responsive sizing not yet addressed.