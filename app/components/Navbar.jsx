"use client";
import Link from "next/link";
import { useCart } from "@/app/context/cart-context";

export default function Navbar() {
  const { count } = useCart();

  return (
    <nav className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Link href="/" className="text-xl font-semibold tracking-tight text-slate-900">
          Noida Society Market
        </Link>
        <p className="text-sm text-slate-500">Local marketplace for Noida society residents.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600">
        <Link href="/" className="hover:text-indigo-600">
          Home
        </Link>
        <Link href="/about" className="hover:text-indigo-600">
          About
        </Link>
        <Link href="/cart" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700">
          Cart
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white/15 text-xs font-semibold">
            {count}
          </span>
        </Link>
      </div>
    </nav>
  );
}
