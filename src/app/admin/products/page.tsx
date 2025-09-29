"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/types/product";
import {
  watchProducts, addProduct, updateProduct, deleteProduct,
  toggleActive, uploadProductImage
} from "@/lib/products";

export default function AdminProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [q, setQ] = useState("");

  // форма
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // редагування
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    const stop = watchProducts((list) => setItems(Array.isArray(list) ? list : []));
    return () => { try { stop && stop(); } catch {} };
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    const base = Array.isArray(items) ? items : [];
    if (!s) return base;
    return base.filter(p =>
      (p.title || "").toLowerCase().includes(s) ||
      (p.subtitle || "").toLowerCase().includes(s)
    );
  }, [q, items]);

  async function onUpload() {
    if (!imageFile) return;
    setBusy(true);
    try {
      const url = await uploadProductImage(imageFile);
      setImageUrl(url);
    } catch (e:any) {
      alert(e?.message || "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !(imageUrl)) {
      setErr("Заповни назву та завантаж картинку (Upload).");
      return;
    }
    setBusy(true); setErr(null);
    try {
      if (editId) {
        await updateProduct(editId, {
          title, subtitle, price: Number(price || 0), imageUrl
        });
        setEditId(null);
      } else {
        await addProduct({
          title, subtitle, price: Number(price || 0),
          imageUrl, active: true
        } as Omit<Product,"id"|"createdAt">);
      }
      // reset
      setTitle(""); setSubtitle(""); setPrice(""); setImageFile(null); setImageUrl("");
    } catch (e:any) {
      setErr(e?.message || "Save failed");
    } finally {
      setBusy(false);
    }
  }

  function onEdit(p: Product) {
    setEditId(p.id);
    setTitle(p.title || "");
    setSubtitle(p.subtitle || "");
    setPrice(String(p.price ?? ""));
    setImageUrl(p.imageUrl || "");
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <h1 className="admin-h1">Products</h1>

      {/* Фільтри та форма */}
      <section className="panel" style={{ padding: 16 }}>
        <div className="adm2-header">
          <div className="adm2-actions">
            <input className="inp inp--lg" placeholder="Search…" value={q} onChange={e=>setQ(e.target.value)} />
          </div>
        </div>

        <div className="adm2-card">
          <div className="adm2-card-header">
            <b>{editId ? "Edit product" : "Add new product"}</b>
          </div>
          <form className="adm2-form" onSubmit={onSubmit}>
            <label className="fld">
              <span>Title</span>
              <input className="inp" value={title} onChange={e=>setTitle(e.target.value)} required />
            </label>
            <label className="fld">
              <span>Subtitle</span>
              <input className="inp" value={subtitle} onChange={e=>setSubtitle(e.target.value)} />
            </label>
            <label className="fld">
              <span>Price (€)</span>
              <input className="inp" type="number" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} required />
            </label>

            <label className="fld" style={{gridColumn:"span 6"}}>
              <span>Image file</span>
              <input className="inp" type="file" accept="image/*" onChange={e=>setImageFile(e.target.files?.[0] || null)} />
              <div style={{display:"flex", gap:10, marginTop:8}}>
                <button type="button" className="btn ghost" onClick={onUpload} disabled={!imageFile || busy}>Upload</button>
                {imageUrl && <a className="btn ghost" href={imageUrl} target="_blank">Open image</a>}
              </div>
            </label>

            {err && <div className="fld" style={{gridColumn:"span 12"}}><p style={{color:"tomato",margin:0}}>{err}</p></div>}

            <div className="adm2-form-actions">
              <button className="btn" disabled={busy}>{editId ? "Save changes" : "Add product"}</button>
              {editId && <button type="button" className="btn ghost" onClick={()=>{
                setEditId(null); setTitle(""); setSubtitle(""); setPrice(""); setImageFile(null); setImageUrl("");
              }}>Cancel</button>}
            </div>
          </form>
        </div>
      </section>

      {/* Сітка товарів */}
      <div className="adm2-grid">
        {filtered.map(p => (
          <section className="adm2-card prod" key={p.id}>
            <div className="prod-img">
              <img src={p.imageUrl || "/product-placeholder.svg"} alt="" />
              {!p.active && <span className="badge">Inactive</span>}
            </div>
            <div className="prod-meta">
              <div>
                <h4>{p.title}</h4>
                <p className="muted">{p.subtitle}</p>
              </div>
              <b>€{Number(p.price).toFixed(2)}</b>
            </div>
            <div className="prod-actions" style={{display:"flex", gap:8, padding:"0 14px 14px"}}>
              <a className="btn ghost" href={`/product/${p.id}`} target="_blank">Open</a>
              <button className="btn ghost" onClick={()=>onEdit(p)}>Edit</button>
              <button className="btn ghost" onClick={()=>toggleActive(p.id, !p.active)}>{p.active ? "Disable" : "Enable"}</button>
              <button className="btn danger" onClick={()=>{ if(confirm("Delete product?")) deleteProduct(p.id); }}>Delete</button>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
