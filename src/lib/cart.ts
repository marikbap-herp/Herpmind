"use client";
import type { Product } from "../types/product";

const KEY = "hm_cart";

export type CartItem = { id: string; title: string; price: number; imageUrl: string; qty: number };

function safeLS() {
  try { localStorage.setItem("__t","1"); localStorage.removeItem("__t"); return localStorage; }
  catch { return null; }
}

export function getCart(): CartItem[] {
  const ls = safeLS(); if (!ls) return [];
  try { const raw = ls.getItem(KEY); return raw ? JSON.parse(raw) as CartItem[] : []; }
  catch { return []; }
}
export function saveCart(items: CartItem[]) {
  const ls = safeLS(); if (!ls) return;
  try { ls.setItem(KEY, JSON.stringify(items)); } catch {}
}

export function addToCart(p: Product, qty = 1) {
  const items = getCart();
  const i = items.findIndex(x => x.id === p.id);
  if (i > -1) items[i].qty += qty;
  else items.unshift({ id: p.id, title: p.title, price: p.price, imageUrl: p.imageUrl, qty });
  saveCart(items);
}

export function setQty(id: string, qty: number) {
  const items = getCart();
  const i = items.findIndex(x => x.id === id);
  if (i === -1) return;
  items[i].qty = Math.max(1, qty);
  saveCart(items);
}

export function removeItem(id: string) {
  saveCart(getCart().filter(x => x.id !== id));
}

export function clearCart() {
  saveCart([]);
}

export function total(items: CartItem[]) {
  return items.reduce((s, x) => s + x.price * x.qty, 0);
}
