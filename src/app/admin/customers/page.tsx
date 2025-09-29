// src/app/admin/customers/page.tsx
"use client";
import { useEffect, useState } from "react";
import type { UserProfile } from "../../../lib/users";
import { watchUsers, getOrdersByUserId } from "../../../lib/users";

type Order = {
  id: string;
  userId: string;
  items: Array<{ productId: string; title: string; qty: number; price: number; imageUrl?: string }>;
  total: number;
  status: "new" | "paid" | "shipped" | "canceled";
  createdAt: any;
};

export default function CustomersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [selected, setSelected] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    const stop = watchUsers((list) => setUsers(Array.isArray(list) ? list : []));
    return () => { try { stop && stop(); } catch {} };
  }, []);

  async function openUser(u: UserProfile) {
    setSelected(u);
    setLoadingOrders(true);
    try {
      const list = await getOrdersByUserId(u.uid);
      setOrders(Array.isArray(list) ? list : []);
    } finally {
      setLoadingOrders(false);
    }
  }

  return (
    <>
      <h1 className="admin-h1">Customers</h1>

      <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 16 }}>
        {/* LEFT: Customers list */}
        <section className="panel" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: 12, borderBottom: "1px solid var(--border)" }}>
            <input className="inp inp--lg" placeholder="Search customers…" />
          </div>

          <div style={{ maxHeight: "70vh", overflow: "auto" }}>
            {users.map((u) => (
              <button
                key={u.uid}
                onClick={() => openUser(u)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: 12,
                  borderBottom: "1px solid var(--border)",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: 700 }}>{u.displayName || "—"}</div>
                <div style={{ color: "var(--txt-2)", fontSize: 12 }}>{u.email}</div>
              </button>
            ))}
          </div>
        </section>

        {/* RIGHT: Details */}
        <section className="panel" style={{ padding: 16 }}>
          {!selected ? (
            <p style={{ color: "var(--txt-2)" }}>Обери клієнта зліва, щоб побачити його замовлення.</p>
          ) : (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>{selected.displayName || selected.email}</h3>
                  <div style={{ color: "var(--txt-2)" }}>{selected.email}</div>
                </div>
              </div>

              {loadingOrders ? (
                <p>Завантаження замовлень…</p>
              ) : orders.length === 0 ? (
                <p style={{ color: "var(--txt-2)" }}>Немає замовлень.</p>
              ) : (
                <div style={{ display: "grid", gap: 12 }}>
                  {orders.map((o) => (
                    <div key={o.id} className="adm2-card" style={{ padding: 12 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div>
                          <b>Order #{o.id.slice(0, 6)}</b>
                          <div style={{ color: "var(--txt-2)", fontSize: 12 }}>
                            {String(o.status).toUpperCase()}
                          </div>
                        </div>
                        <div>
                          <b>${Number(o.total).toFixed(2)}</b>
                        </div>
                      </div>

                      <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
                        {o.items?.map((it, i) => (
                          <div
                            key={i}
                            style={{ display: "flex", gap: 10, alignItems: "center" }}
                          >
                            {it.imageUrl && (
                              <img
                                src={it.imageUrl}
                                alt=""
                                style={{
                                  width: 42,
                                  height: 42,
                                  objectFit: "cover",
                                  borderRadius: 8,
                                }}
                              />
                            )}
                            <div style={{ flex: 1 }}>
                              <div style={{ fontWeight: 600 }}>{it.title}</div>
                              <div style={{ color: "var(--txt-2)", fontSize: 12 }}>
                                Qty: {it.qty} × ${Number(it.price).toFixed(2)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
