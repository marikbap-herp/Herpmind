"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection, addDoc, serverTimestamp, onSnapshot, query, limit
} from "firebase/firestore";

export default function FirebaseDebug() {
  const [log, setLog] = useState<string[]>([]);
  function push(m:string){ setLog(s=>[m, ...s].slice(0,100)); }

  useEffect(() => {
    push("starting listen to products…");
    try {
      const stop = onSnapshot(query(collection(db, "products"), limit(1)), (snap)=>{
        push("listen OK (products size="+snap.size+")");
      }, (err)=>{
        push("listen ERROR: "+ (err?.message || String(err)));
      });
      return () => { try{ stop(); }catch{} };
    } catch (e:any) {
      push("listen TRY/CATCH ERROR: "+(e?.message||String(e)));
    }
  }, []);

  async function writeTest(){
    try{
      await addDoc(collection(db,"__healthcheck"), { t: serverTimestamp() });
      push("write OK (__healthcheck)");
    }catch(e:any){
      push("write ERROR: "+(e?.message||String(e)));
    }
  }

  return (
    <main className="products-grid" style={{paddingTop:24}}>
      <section className="panel" style={{gridColumn:"1 / -1", padding:18}}>
        <h1 style={{marginTop:0}}>Firebase Health</h1>
        <p>ProjectId має збігатися з тим, що в консолі: дивись у DevTools Console.</p>
        <div style={{display:"flex", gap:10}}>
          <button className="btn" onClick={writeTest}>Write test doc</button>
          <a className="btn ghost" href="/admin/products">Go Admin → Products</a>
        </div>
      </section>

      <section className="panel" style={{gridColumn:"1 / -1", padding:18}}>
        <b>Logs</b>
        <pre style={{whiteSpace:"pre-wrap"}}>{log.join("\n")}</pre>
      </section>
    </main>
  );
}
