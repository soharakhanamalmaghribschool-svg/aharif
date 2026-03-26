import type { PageBlock } from "../types/cms";

export type BlockComponentMap = Record<PageBlock["__component"], string>;

export const componentMap: BlockComponentMap = {
  "blocks.hero-banner": "HeroBanner",
  "blocks.product-grid": "ProductGrid",
  "blocks.featured-collection": "FeaturedCollection",
  "blocks.testimonials": "Testimonials",
  "blocks.promo-banner": "PromoBanner",
  "blocks.newsletter-signup": "NewsletterSignup",
};

export function resolveComponentName(component: PageBlock["__component"]): string {
  return componentMap[component] ?? "UnknownBlock";
}
