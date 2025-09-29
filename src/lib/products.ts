"use client";

import {
  collection, query, orderBy, onSnapshot, addDoc, updateDoc, deleteDoc,
  doc, getDoc, getDocs
} from "firebase/firestore";
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage, auth } from "./firebase";
import type { Product } from "@/types/product";

const COL = "products";

/** live-підписка (по createdAt desc) */
export function watchProducts(cb: (list: Product[]) => void) {
  const q = query(collection(db, COL), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Product[];
    cb(list);
  });
}

/** всі товари одноразово */
export async function getAllProducts(): Promise<Product[]> {
  const q = query(collection(db, COL), orderBy("createdAt", "desc"));
  const s = await getDocs(q);
  return s.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Product[];
}

/** один товар */
export async function getProduct(id: string): Promise<Product | null> {
  const s = await getDoc(doc(db, COL, id));
  if (!s.exists()) return null;
  return { id: s.id, ...(s.data() as any) } as Product;
}

/** створити */
export async function addProduct(p: Omit<Product, "id" | "createdAt">) {
  const payload = {
    ...p,
    price: Number(p.price) || 0,
    stock: p.stock !== undefined ? Number(p.stock) : 0,
    active: !!p.active,
    createdAt: Date.now(),
  };
  const ref = await addDoc(collection(db, COL), payload as any);
  return ref.id;
}

/** оновити */
export async function updateProduct(id: string, patch: Partial<Product>) {
  await updateDoc(doc(db, COL, id), {
    ...patch,
    price: patch.price !== undefined ? Number(patch.price) : undefined,
    stock: patch.stock !== undefined ? Number(patch.stock) : undefined,
  } as any);
}

/** видалити */
export async function deleteProduct(id: string) {
  await deleteDoc(doc(db, COL, id));
}

/** перемкнути активність */
export async function toggleActive(id: string, next: boolean) {
  await updateDoc(doc(db, COL, id), { active: !!next } as any);
}

/** аплоад одного зображення → URL */
export async function uploadProductImage(file: File): Promise<string> {
  const uid = auth.currentUser?.uid || "anon";
  const safe = file.name.replace(/\s+/g, "_");
  const ref = storageRef(storage, `product-images/${uid}/${Date.now()}_${safe}`);
  await uploadBytes(ref, file);
  return await getDownloadURL(ref);
}

/** аплоад кількох зображень → масив URL */
export async function uploadGallery(files: FileList | File[]): Promise<string[]> {
  const arr: File[] = Array.isArray(files) ? (files as File[]) : Array.from(files as FileList);
  const urls = await Promise.all(arr.map((f: File) => uploadProductImage(f)));
  return urls;
}
