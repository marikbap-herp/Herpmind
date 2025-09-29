"use client";
import { db } from "./firebase";
import {
  collection, doc, setDoc, getDoc, onSnapshot, query, orderBy, limit, startAfter,
  getDocs
} from "firebase/firestore";
import type { HMUser } from "@/types/user";

const COL = "users";

export async function ensureUserProfile(u: { uid: string, email: string | null, displayName?: string | null, phoneNumber?: string | null }) {
  const ref = doc(db, COL, u.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    const payload: HMUser = {
      uid: u.uid,
      email: u.email || "",
      displayName: u.displayName || "",
      phone: u.phoneNumber || "",
      createdAt: Date.now(),
      role: "customer",
    };
    await setDoc(ref, payload);
  }
}

export type UsersPage = { users: HMUser[]; cursor: any | null };

export async function fetchUsersPage(pageSize = 20, cursor?: any): Promise<UsersPage> {
  const c = collection(db, COL);
  const q = cursor
    ? query(c, orderBy("createdAt", "desc"), startAfter(cursor), limit(pageSize))
    : query(c, orderBy("createdAt", "desc"), limit(pageSize));
  const s = await getDocs(q);
  const users = s.docs.map(d => d.data() as HMUser);
  const nextCursor = s.docs.length ? s.docs[s.docs.length - 1] : null;
  return { users, cursor: nextCursor };
}

export function watchUsers(cb:(users: HMUser[])=>void) {
  const qy = query(collection(db, COL), orderBy("createdAt", "desc"));
  return onSnapshot(qy, (snap) => {
    cb(snap.docs.map(d => d.data() as HMUser));
  });
}
