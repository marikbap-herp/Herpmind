"use client";
import { addToCart } from "../lib/cart";
import { getProduct } from "../lib/products";

type Props = {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  imageUrl: string;
};

export default function ProductCard({ id, title, subtitle, price, imageUrl }: Props) {
  const onAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    const p = await getProduct(id);
    if (!p) {
      alert("Product not found");
      return;
    }
    addToCart(p, 1);
    alert("Added to cart");
  };

  return (
    <article className="product">
      <a href={`/product/${id}`} style={{ display: "block" }}>
        <img src={imageUrl} alt={title} />
      </a>
      <h3 style={{ marginTop: 12 }}>
        <a href={`/product/${id}`} style={{ color: "inherit", textDecoration: "none" }}>
          {title}
        </a>
      </h3>
      {subtitle && <p>{subtitle}</p>}
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <a className="btn-ghost" href={`/product/${id}`}>Details</a>
        <button className="buy-button" onClick={onAdd}>€{price} • Add</button>
      </div>
    </article>
  );
}
