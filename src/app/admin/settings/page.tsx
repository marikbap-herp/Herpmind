"use client";
import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, setDoc, doc } from "firebase/firestore";

// створює 2 demo users у колекції `users`
async function seedUsers() {
  const users = [
    { uid: "demo_u1", email: "jane@example.com", displayName: "Jane Gecko", photoURL: "" },
    { uid: "demo_u2", email: "mark@example.com", displayName: "Mark Python", photoURL: "" },
  ];
  for (const u of users) {
    await setDoc(doc(db, "users", u.uid), { ...u, createdAt: serverTimestamp() }, { merge: true });
  }
}

// створює 2 demo orders (по одному на кожного)
async function seedOrders() {
  const orders = [
    {
      userId: "demo_u1",
      items: [
        { productId: "p1", title: "Smart Terrarium 90×45×45", qty: 1, price: 299 },
        { productId: "p2", title: "UVB Lamp Pro", qty: 1, price: 59 },
      ],
      total: 358,
      status: "paid",
    },
    {
      userId: "demo_u2",
      items: [
        { productId: "p3", title: "Heating Mat Wi-Fi", qty: 2, price: 39 },
      ],
      total: 78,
      status: "new",
    },
  ];
  for (const o of orders) {
    await addDoc(collection(db, "orders"), { ...o, createdAt: serverTimestamp() });
  }
}

export default function SettingsPage() {
  const [msg, setMsg] = useState<string>("");

  return (
    <>
      <h1 className="admin-h1">Settings</h1>
      <section className="panel" style={{ padding: 16, display: "grid", gap: 12, maxWidth: 560 }}>
        <button className="btn" onClick={async ()=>{
          setMsg("Seeding users…");
          await seedUsers();
          setMsg("Users seeded ✅");
        }}>Seed demo users</button>

        <button className="btn" onClick={async ()=>{
          setMsg("Seeding orders…");
          await seedOrders();
          setMsg("Orders seeded ✅");
        }}>Seed demo orders</button>

        {msg && <p style={{ color: "var(--txt-2)" }}>{msg}</p>}
        <p style={{ color: "var(--txt-2)" }}>
          Після сідів відкрий <b>Admin → Customers</b>, обери клієнта зліва — побачиш його замовлення справа.
        </p>
      </section>
    </>
  );
}
