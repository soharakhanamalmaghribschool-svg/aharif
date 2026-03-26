import { Product } from "../frontend/src/types/cms";

const products: Product[] = [
  { id: 1, name: "AURA Chrono S1 Stainless Steel Minimal Watch", slug: "chrono-s1", price: 249, discount_price: 199, stock_status: "in_stock", category: { name: "Watches", slug: "watches" } },
  { id: 2, name: "Core Oversized Premium Cotton Tee in Stone Gray", slug: "core-tee", price: 49, stock_status: "low_stock", category: { name: "T-Shirts", slug: "t-shirts" } },
  { id: 3, name: "Stride Flow Running Sneaker - Cloud White / Black", slug: "stride-flow", price: 139, stock_status: "out_of_stock", category: { name: "Shoes", slug: "shoes" } },
  { id: 4, name: "Noir Dial Classic Leather Strap Watch - Limited Edition", slug: "noir-dial", price: 299, stock_status: "in_stock", category: { name: "Watches", slug: "watches" } }
];

function stockLabel(stock: Product["stock_status"]) {
  if (stock === "in_stock") return { text: "In stock", className: "stock in" };
  if (stock === "low_stock") return { text: "Only few left", className: "stock low" };
  return { text: "Out of stock", className: "stock out" };
}

export default function HomePage() {
  return (
    <main>
      <header className="header">
        <div className="container headerInner">
          <div className="brand">AURA</div>
          <nav className="nav">
            <span>Watches</span><span>T-Shirts</span><span>Shoes</span><span>New Arrivals</span>
          </nav>
          <div>🔍 🛒</div>
        </div>
      </header>

      <section className="container hero">
        <h1>Minimal Premium Storefront</h1>
        <p>Mobile-first commerce UI with conversion-focused product discovery and clean brand storytelling.</p>
        <button className="btn btnPrimary">Shop New Arrivals</button>
      </section>

      <section className="container" style={{ marginBottom: 40 }}>
        <div className="filters">
          <div className="chip">All</div><div className="chip">Watches</div><div className="chip">T-Shirts</div><div className="chip">Shoes</div><div className="chip">In Stock Only</div>
        </div>

        <div className="grid">
          {products.map((product) => {
            const s = stockLabel(product.stock_status);
            return (
              <article className="card" key={product.id}>
                <div className="media">Image coming soon</div>
                <div className="content">
                  <p className="meta">{product.category?.name ?? "Category"}</p>
                  <h3 className="name">{product.name}</h3>
                  <div className="priceRow">
                    <span>${product.discount_price ?? product.price}</span>
                    {product.discount_price ? <span className="oldPrice">${product.price}</span> : null}
                  </div>
                  <span className={s.className}>{s.text}</span>
                </div>
                <div className="cardFooter">
                  <button className="btn btnPrimary fullBtn" disabled={product.stock_status === "out_of_stock"}>
                    {product.stock_status === "out_of_stock" ? "Notify me" : "Add to cart"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
