// src/app/admin/layout.tsx
"use client";

import { ReactNode, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Package, ShoppingCart, Users, Settings } from "lucide-react";
import { useAuth } from "@/lib/auth";

const links = [
  { name: "Dashboard", icon: Home, href: "/admin" },
  { name: "Orders",    icon: ShoppingCart, href: "/admin/orders" },
  { name: "Products",  icon: Package, href: "/admin/products" },
  { name: "Customers", icon: Users, href: "/admin/customers" },
  { name: "Settings",  icon: Settings, href: "/admin/settings" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const ownerEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.toLowerCase() || "";

  useEffect(() => {
    if (loading) return;
    const isOwner = user?.email?.toLowerCase() === ownerEmail;
    if (!isOwner) router.replace("/login");
  }, [loading, user, ownerEmail, router]);

  if (loading) {
    return <div style={{minHeight:"50vh",display:"grid",placeItems:"center"}}>Завантаження…</div>;
  }

 

  const shell: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "260px 1fr",
    minHeight: "calc(100vh - 64px)",
  };
  const aside: React.CSSProperties = {
    borderRight: "1px solid rgba(255,255,255,.12)",
    background: "rgba(16,21,32,.9)",
    position: "sticky",
    top: 64,
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  };
  const brand: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 12,
    background: "rgba(14,18,28,.9)",
    fontWeight: 700,
  };
  const nav: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginTop: 4,
  };
  const item: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    borderRadius: 10,
    color: "inherit",
    textDecoration: "none",
    border: "1px solid transparent",
  };
  const activeItem: React.CSSProperties = {
    ...item,
    background: "rgba(34,197,94,.10)",
    border: "1px solid rgba(34,197,94,.35)",
    boxShadow: "0 4px 18px rgba(0,0,0,.25), inset 0 0 0 1px rgba(34,197,94,.15)",
    fontWeight: 700,
  };
  const main: React.CSSProperties = { padding: 18, maxWidth: 1200, width: "100%" };

  return (
    <>
     
      <div style={shell}>
        <aside style={aside}>
          <div style={brand}>
            <img src="/logo.svg" alt="HerpMind" style={{ width: 22, height: 22, objectFit: "contain" }} />
            <span>Admin</span>
          </div>

          <nav style={nav}>
            {links.map(({ name, icon: Icon, href }) => {
              const active = pathname === href || (href !== "/admin" && pathname?.startsWith(href));
              return (
                <Link key={href} href={href} style={active ? activeItem : item}>
                  <Icon size={18} />
                  <span>{name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <main style={main}>{children}</main>
      </div>
    </>
  );
}
