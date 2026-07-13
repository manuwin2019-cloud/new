"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "@/components/ui";

export function MarketingNav() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 lg:px-8">
      <Link href="/" className="flex items-center gap-3 text-[15px] font-bold"><LogoMark /> Approve</Link>
      <nav className="desktop-only flex items-center gap-7 text-[13px] font-medium text-[#595956]">
        <a href="#produkt" className="hover:text-black">Produkt</a><a href="#ablauf" className="hover:text-black">So funktioniert’s</a><Link href="/pricing" className="hover:text-black">Preise</Link>
      </nav>
      <div className="desktop-only flex items-center gap-2"><Link href="/login" className="rounded-full px-4 py-2 text-[13px] font-semibold hover:bg-[#f1f1ef]">Anmelden</Link><Link href="/register" className="rounded-full bg-[#111] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#303030]">14 Tage kostenlos</Link></div>
      <button onClick={() => setOpen(!open)} className="grid size-9 place-items-center rounded-full lg:hidden" aria-label="Menü"><Menu size={19} /></button>
    </div>
    {open && <div className="grid gap-1 border-t border-[#eee] bg-white p-4 lg:hidden"><a href="#produkt" className="rounded-xl p-3">Produkt</a><Link href="/pricing" className="rounded-xl p-3">Preise</Link><Link href="/login" className="rounded-xl p-3">Anmelden</Link><Link href="/register" className="rounded-xl bg-black p-3 text-center text-white">Kostenlos testen</Link></div>}
  </header>;
}
