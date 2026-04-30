"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurrentUser, logout, type User } from "@/lib/auth";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => { setUser(getCurrentUser()); }, [pathname]);

  const handleLogout = () => {
    logout();
    setUser(null);
    router.push("/login");
  };

  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={`px-3 py-2 text-sm font-medium transition ${
        pathname === href ? "text-indigo-600" : "text-slate-600 hover:text-indigo-600"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-xl font-bold text-transparent">
          HAF<span className="text-slate-800">Shop</span>
        </Link>
        <div className="flex items-center gap-1">
          {link("/products", "Produk")}
          {user ? (
            <>
              <span className="ml-2 hidden text-sm text-slate-500 md:inline">Hai, {user.username}</span>
              <button onClick={handleLogout} className="ml-2 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-slate-700">
                Logout
              </button>
            </>
          ) : (
            <>
              {link("/login", "Login")}
              <Link href="/register" className="ml-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
