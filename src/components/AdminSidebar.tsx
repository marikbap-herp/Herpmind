"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, ShoppingCart, Users, Settings } from "lucide-react";

const links = [
  { name: "Dashboard", icon: Home, href: "/admin" },
  { name: "Orders",    icon: ShoppingCart, href: "/admin/orders" },
  { name: "Products",  icon: Package, href: "/admin/products" },
  { name: "Customers", icon: Users, href: "/admin/customers" },
  { name: "Settings",  icon: Settings, href: "/admin/settings" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="aside">
      {/* 🔗 логотип як посилання на головний сайт */}
      <Link href="/" className="brand-row">
        <div className="logo-dot" />
        <span className="brand-text">HERPMIND</span>
      </Link>

      <nav className="nav-col">
        {links.map(({ name, icon: Icon, href }) => {
          const active = pathname === href;
          return (
            <Link
              key={name}
              href={href}
              className={`nav-item ${active ? "is-active" : ""}`}
            >
              <Icon size={18} />
              <span>{name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
