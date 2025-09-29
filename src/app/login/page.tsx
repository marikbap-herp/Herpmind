"use client";
import { useState } from "react";
import { login, loginWithGoogle } from "../../lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr(null);
    try {
      await login(email, password);
      location.href = "/";
    } catch (e: any) {
      setErr(e?.message ?? "Failed to sign in");
    } finally {
      setBusy(false);
    }
  }

  async function onGoogle() {
    setBusy(true); setErr(null);
    try {
      await loginWithGoogle();
      location.href = "/";
    } catch (e: any) {
      setErr(e?.message ?? "Google sign-in failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="products-grid" style={{ paddingTop: 24 }}>
      <section className="panel" style={{ padding: 18, gridColumn: "1 / -1", maxWidth: 520, margin: "0 auto" }}>
        <h1 style={{ marginTop: 0 }}>Sign in</h1>
        <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
          <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
          {err && <p style={{ color: "tomato", margin: 0 }}>{err}</p>}
          <button className="btn" disabled={busy}>Sign in</button>
          <button type="button" className="btn-ghost" onClick={onGoogle} disabled={busy}>Sign in with Google</button>
        </form>
        <p style={{ marginTop: 12 }}>No account? <a href="/signup">Create one →</a></p>
      </section>
    </main>
  );
}
