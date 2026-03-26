export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  discount_price?: number;
  images?: { url: string; alt?: string }[];
  category?: { name: string; slug: string };
  sizes?: string[];
  colors?: string[];
  stock_status: StockStatus;
  short_description?: string;
  full_description?: string;
  rating?: number;
}

export type PageBlock =
  | { __component: "blocks.hero-banner"; heading: string; subheading?: string }
  | { __component: "blocks.product-grid"; title: string; source: "category" | "collection" | "manual" }
  | { __component: "blocks.featured-collection"; headline?: string }
  | { __component: "blocks.testimonials"; heading?: string; items: Array<{ quote: string; name?: string }> }
  | { __component: "blocks.promo-banner"; message: string; coupon_code?: string }
  | { __component: "blocks.newsletter-signup"; heading: string; incentive_text?: string };
