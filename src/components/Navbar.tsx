"use client";

import Link from "next/link";
import { useAuth, logout, isAdmin } from "@/lib/auth";

export default function Navbar() {
  const { user, loading } = useAuth();

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 24px",
        borderBottom: "1px solid var(--border)",
        background: "var(--panel)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
        <img src="/logo.svg" alt="HerpMind" style={{ width: 28, height: 28, objectFit: "contain" }} />
        HerpMind
      </Link>

      <nav style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>

        {!loading && user && isAdmin(user.email) && (
          <Link href="/admin" className="btn-ghost">Admin</Link>
        )}

        {!loading && user ? (
          <>
            <Link href="/account">Account</Link>
            <button className="btn-ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}
