"use client";
import { use, useEffect, useMemo, useState } from "react";
import type { Product } from "../../../types/product";
import { getProduct } from "../../../lib/products";
import { addToCart } from "../../../lib/cart";

export default function ProductDetailPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = use(params);

  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const [thumb, setThumb] = useState<string | null>(null);

  // ⬇ асинхронне завантаження товару
  useEffect(() => {
    (async () => {
      const p = await getProduct(id);
      setProduct(p);
      setThumb(p?.imageUrl ?? null);
    })();
  }, [id]);

  const gallery = useMemo(() => {
    if (!product) return [];
    const arr = [product.imageUrl, ...(product.images ?? [])].filter(Boolean);
    return Array.from(new Set(arr));
  }, [product]);

  if (!product) {
    return (
      <main className="products-grid" style={{ paddingTop: 24 }}>
        <section className="panel" style={{ padding: 18 }}>
          <p style={{ margin: 0 }}>Product not found.</p>
          <p><a className="btn-ghost" href="/products">← Back to products</a></p>
        </section>
      </main>
    );
  }

  function add() {
    // звужуємо тип, щоб TS не бурчав
    const p = product;
    if (!p) return;
    addToCart(p, qty);
    alert("Added to cart");
  }

  return (
    <main className="products-grid" style={{ paddingTop: 24 }}>
      <nav style={{ gridColumn: "1 / -1", marginBottom: -8, color: "var(--txt-2)" }}>
        <a href="/" className="btn-ghost" style={{ padding: "6px 10px", marginRight: 8 }}>Home</a>
        <span> / </span>
        <a href="/products" className="btn-ghost" style={{ padding: "6px 10px", marginInline: 8 }}>Products</a>
        <span> / </span>
        <span style={{ opacity: .9 }}>{product.title}</span>
      </nav>

      <section className="product-detail" style={{ gridColumn: "1 / -1" }}>
        <div>
          <img className="main-image" src={thumb ?? product.imageUrl} alt={product.title} />
          {gallery.length > 1 && (
            <div className="thumbnail-gallery" style={{ marginTop: 12 }}>
              {gallery.map((src, i) => (
                <img
                  key={i}
                  className={`thumbnail ${src===thumb ? "active" : ""}`}
                  src={src}
                  alt={`thumb-${i}`}
                  onClick={() => setThumb(src)}
                  style={{ cursor: "pointer" }}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 style={{ marginTop: 0 }}>{product.title}</h1>
          {product.subtitle && <p style={{ color:"var(--txt-2)", marginTop: 6 }}>{product.subtitle}</p>}

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
            <span className="badge ok">In stock</span>
            {product.active ? null : <span className="badge warn">Hidden</span>}
          </div>

          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 12 }}>€{product.price}</div>

          <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 14 }}>
            <label>Qty
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e)=>setQty(Math.max(1, Number(e.target.value||1)))}
                style={{ width: 80, marginLeft: 8 }}
              />
            </label>
            <button className="add-to-cart-btn" onClick={add} disabled={!product}>
              Add to cart
            </button>
          </div>

          <div className="panel" style={{ padding: 16, marginTop: 16 }}>
            <h3 style={{ marginTop: 0 }}>Description</h3>
            <p style={{ color:"var(--txt-2)", marginTop: 8 }}>
              {product.description ?? "Premium terrarium with modular build, app control for temperature, humidity and lighting, silent fans, and optic-glass panels."}
            </p>
          </div>

          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="panel" style={{ padding: 16, marginTop: 12 }}>
              <h3 style={{ marginTop: 0 }}>Specifications</h3>
              <table className="table" style={{ marginTop: 8 }}>
                <tbody>
                  {(Object.entries(product.specs as Record<string,string>)).map(([k, v]) => (
                    <tr key={k}><td style={{ width: 220, color:"var(--txt-2)" }}>{k}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
