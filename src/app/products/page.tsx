"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import ProductCard from "../../components/ProductCard";
import type { Product } from "../../types/product";
import { getProducts } from "../../lib/products";

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    (async () => {
      const list = await getProducts();    // ← чекаємо Promise
      setItems(list.filter(p => p.active));
    })();
  }, []);

  return (
    <>
      <Navbar />
      <section className="products-grid" id="products">
        {items.length === 0 && (
          <div className="panel" style={{ padding: 18, gridColumn: "1 / -1", textAlign: "center" }}>
            <p>No products yet.</p>
          </div>
        )}
        {items.map(p => (
          <ProductCard
            key={p.id}
            id={p.id}
            title={p.title}
            subtitle={p.subtitle}
            price={p.price}
            imageUrl={p.imageUrl}
          />
        ))}
      </section>
    </>
  );
}
