# Aura Commerce System Blueprint

Production-ready blueprint for a mobile-first fashion e-commerce stack (watches, t-shirts, shoes) with Strapi v5 + Next.js.

## Stack
- Frontend: Next.js App Router + React Server Components + Tailwind
- CMS: Strapi v5 (dynamic zones, components, workflows, RBAC)
- Search: Meilisearch/Algolia (MVP fallback: indexed API + Postgres)
- Payments: Stripe or Adyen
- Media: Strapi Upload + S3/R2 + CDN
- Analytics: GA4 + server-side commerce events

## Goals
- Maximize purchases (conversion, AOV, checkout completion)
- Improve discovery (filter usage, search success, PDP views/session)
- Keep UI premium, minimal, and fast

See `docs/system-blueprint.md` for complete UX, layouts, component rules, and CMS mappings.
