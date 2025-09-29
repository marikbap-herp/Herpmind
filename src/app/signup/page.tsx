"use client";
import { useState } from "react";
import { createAccount } from "@/lib/auth";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr(null);
    try {
      await createAccount(email, password);
      location.href = "/account";
    } catch (e: any) {
      setErr(e?.message ?? "Sign up failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="products-grid" style={{ paddingTop: 24 }}>
      <section className="panel" style={{ padding: 18, gridColumn: "1 / -1", maxWidth: 520, margin: "0 auto" }}>
        <h1 style={{ marginTop: 0 }}>Create account</h1>
        <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
          <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
          {err && <p style={{ color: "tomato", margin: 0 }}>{err}</p>}
          <button className="btn" disabled={busy}>Sign up</button>
        </form>
        <p style={{ marginTop: 12 }}>Already have an account? <a href="/login">Sign in →</a></p>
      </section>
    </main>
  );
}
