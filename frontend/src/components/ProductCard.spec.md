# Product Card Spec

- Equal-height card with fixed 4:5 media area.
- Supports missing image via placeholder tile (`Image coming soon`).
- Product name clamps to 2 lines desktop, 3 lines mobile.
- Price row supports `discount_price` + strike-through base price.
- Stock states:
  - in_stock: green status + enabled CTA
  - low_stock: amber status + urgency copy
  - out_of_stock: muted status + disabled cart + notify action
- Category display:
  - single: plain label
  - multi-category future mode: primary + `+N` chip
