# Full-Stack E-Commerce Blueprint (Strapi v5 + Next.js)

## 1) Goal Alignment
- Primary KPI: purchases (conversion rate, AOV, checkout completion)
- Secondary KPI: discovery efficiency (filter usage, search success rate, PDP views/session)
- Brand: modern, premium, minimal, conversion-focused

## 2) CMS Structure (Strapi v5)
Implemented schemas:
- `strapi/content-types/product.json`
- `strapi/content-types/category.json`
- `strapi/content-types/collection.json`
- `strapi/content-types/review.json`
- `strapi/content-types/order.json`
- `strapi/content-types/page.json`

Components:
- Global: `seo`, `header`, `footer`
- Shared: `button`, `badge`, `rating-stars`, `product-card`
- Dynamic blocks: `hero-banner`, `product-grid`, `featured-collection`, `testimonials`, `promo-banner`, `newsletter-signup`

## 3) Dynamic Zone Model
`page.blocks` supports 3–12 blocks:
- hero-banner
- product-grid
- featured-collection
- testimonials
- promo-banner
- newsletter-signup

## 4) Layout Concepts
### A) Minimal Premium Store
- Hero-first, whitespace, big product imagery
- Ideal for confidence and fewer decision points

### B) Marketplace Discovery
- Dense grid + filter-first UX
- Sticky sort + filter chips + category browsing

### C) Story-Based Shopping
- Narrative sections mixed with shoppable blocks
- Great for campaigns and seasonal launches

## 5) Product Card Rules
- Equal-height cards with fixed 4:5 media region
- Works with missing image (placeholder)
- Name clamp: 2 lines desktop, 3 lines mobile
- Pricing supports strike-through + discount badge
- Stock states: in_stock, low_stock, out_of_stock

## 6) Responsive Grid
- Desktop: 4 columns
- Tablet: 2 columns
- Mobile: 1 column
- Spacing: 8pt scale, gap 16/20/24 px by breakpoint

## 7) Checkout UX
- Cart: editable items, totals, shipping estimate
- Checkout: guest checkout + contact/shipping/payment
- Confirmation: order number + tracking CTA

## 8) Optional Content Handling
- No image: placeholder
- No description: fallback copy
- No reviews: “No reviews yet”
- No discount: hide sale UI

## 9) Workflow States
- Draft, Published, Scheduled with clear admin indicators

## 10) Frontend Mapping
See `frontend/src/lib/componentMap.ts` and `frontend/src/types/cms.ts` for type-safe mapping from Strapi dynamic zone blocks to React components.
