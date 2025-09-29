"use client";
import { useAuth, logout } from "../../lib/auth";

export default function AccountPage() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) {
    return (
      <main className="products-grid" style={{ paddingTop: 24 }}>
        <section className="panel" style={{ padding: 18, gridColumn: "1 / -1" }}>
          <p>You are not signed in. <a href="/login">Sign in →</a></p>
        </section>
      </main>
    );
  }
  return (
    <main className="products-grid" style={{ paddingTop: 24 }}>
      <section className="panel" style={{ padding: 18, gridColumn: "1 / -1" }}>
        <h1 style={{ marginTop: 0 }}>Account</h1>
        <p>Email: <b>{user.email}</b></p>
        <button className="btn-ghost" onClick={logout}>Log out</button>
      </section>
    </main>
  );
}
