"use client";
import { db } from "./firebase";
import {
  collection, addDoc, serverTimestamp, query, where, orderBy, onSnapshot,
  getDocs, limit, startAfter
} from "firebase/firestore";
import type { HMOrder, HMOrderItem } from "@/types/order";

const COL = "orders";

export async function createOrder(user: {uid: string, email: string}, items: HMOrderItem[]) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  await addDoc(collection(db, COL), {
    userId: user.uid,
    userEmail: user.email,
    items,
    total,
    status: "pending",
    createdAt: Date.now(),
    createdAtTS: serverTimestamp(),     // зручно для індексів
  });
}

export function watchUserOrders(uid: string, cb:(orders: HMOrder[])=>void) {
  const qy = query(collection(db, COL), where("userId","==",uid), orderBy("createdAt","desc"));
  return onSnapshot(qy, (snap)=> {
    cb(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
  });
}

export type OrdersPage = { orders: HMOrder[]; cursor: any | null };

export async function fetchOrdersPage(pageSize=20, cursor?: any): Promise<OrdersPage> {
  const qy = cursor
    ? query(collection(db, COL), orderBy("createdAt","desc"), startAfter(cursor), limit(pageSize))
    : query(collection(db, COL), orderBy("createdAt","desc"), limit(pageSize));
  const s = await getDocs(qy);
  const orders = s.docs.map(d => ({ id: d.id, ...(d.data() as any)}));
  const nextCursor = s.docs.length ? s.docs[s.docs.length-1] : null;
  return { orders, cursor: nextCursor };
}

export async function fetchOrdersByUser(uid: string): Promise<HMOrder[]> {
  const qy = query(collection(db, COL), where("userId","==",uid), orderBy("createdAt","desc"));
  const s = await getDocs(qy);
  return s.docs.map(d => ({ id: d.id, ...(d.data() as any)}));
}
