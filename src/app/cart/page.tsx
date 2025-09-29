"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { getCart, setQty, removeItem, clearCart, total, type CartItem } from "../../lib/cart";

export default function CartPage() {           // ✅ default export React-компонента
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(getCart());
  }, []);

  function changeQty(id: string, q: number) {
    setQty(id, q);
    setItems(getCart());
  }
  function remove(id: string) {
    removeItem(id);
    setItems(getCart());
  }
  function clear() {
    if (!confirm("Clear cart?")) return;
    clearCart();
    setItems([]);
  }

  const sum = total(items);

  return (
    <>
      <Navbar />
      <main className="products-grid" style={{ paddingTop: 24 }}>
        <section className="panel" style={{ padding: 18, gridColumn: "1 / -1" }}>
          <h1 style={{ marginTop: 0 }}>Your Cart</h1>

          {items.length === 0 ? (
            <p style={{ color: "var(--txt-2)" }}>
              Cart is empty. <a className="btn-ghost" href="/products">Go shopping →</a>
            </p>
          ) : (
            <>
              <table className="table" style={{ width: "100%", marginTop: 8 }}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th style={{ width: 120 }}>Qty</th>
                    <th>Total</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {items.map((x) => (
                    <tr key={x.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <img src={x.imageUrl} alt={x.title} style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }} />
                          <a href={`/product/${x.id}`} className="btn-ghost" style={{ padding: 0 }}>{x.title}</a>
                        </div>
                      </td>
                      <td>€{x.price}</td>
                      <td>
                        <input
                          type="number"
                          min={1}
                          value={x.qty}
                          onChange={(e) => changeQty(x.id, Number(e.target.value || 1))}
                          style={{ width: 80 }}
                        />
                      </td>
                      <td>€{(x.price * x.qty).toFixed(2)}</td>
                      <td>
                        <button className="btn-ghost" onClick={() => remove(x.id)}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
                <button className="btn-ghost" onClick={clear}>Clear cart</button>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>Subtotal: €{sum.toFixed(2)}</div>
                  <a className="btn" href="#">Checkout</a>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}
