"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, CalendarDays, ChevronDown, CircleHelp, CreditCard, LayoutDashboard, Menu, MessageSquareText, Plus, Search, Settings, Users, UsersRound, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui";

const navigation = [
  { href: "/dashboard", label: "Übersicht", icon: LayoutDashboard },
  { href: "/dashboard/calendar", label: "Kalender", icon: CalendarDays },
  { href: "/dashboard/posts", label: "Posts", icon: MessageSquareText },
  { href: "/dashboard/clients", label: "Kunden", icon: UsersRound },
  { href: "/dashboard/notifications", label: "Benachrichtigungen", icon: Bell, count: 3 },
];
const manage = [
  { href: "/dashboard/team", label: "Team", icon: Users },
  { href: "/dashboard/billing", label: "Abrechnung", icon: CreditCard },
  { href: "/dashboard/settings", label: "Einstellungen", icon: Settings },
];

function NavLink({ item, close }: { item: typeof navigation[number]; close?: () => void }) {
  const pathname = usePathname();
  const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
  const Icon = item.icon;
  return <Link onClick={close} href={item.href} className={cn("flex h-9 items-center gap-3 rounded-xl px-3 text-[12px] font-medium transition", active ? "bg-[#e9e9e7] text-black" : "text-[#666663] hover:bg-[#ededeb] hover:text-black")}><Icon size={15} strokeWidth={1.8}/><span>{item.label}</span>{item.count ? <span className="ml-auto grid size-5 place-items-center rounded-full bg-black text-[9px] text-white">{item.count}</span> : null}</Link>;
}

function Sidebar({ close }: { close?: () => void }) {
  return <div className="flex h-full flex-col bg-[#f7f7f6] p-3"><div className="mb-5 flex h-11 items-center justify-between px-2"><Link href="/" className="flex items-center gap-2.5 text-[13px] font-bold"><LogoMark/> Approve</Link>{close && <button onClick={close}><X size={18}/></button>}</div><button className="mb-5 flex h-9 items-center gap-2 rounded-xl border border-[#e1e1de] bg-white px-3 text-[11px] font-semibold shadow-sm"><span className="grid size-5 place-items-center rounded-full bg-[#242424] text-[8px] text-white">AS</span>Apex Social<ChevronDown className="ml-auto" size={13}/></button><nav className="grid gap-1">{navigation.map(item => <NavLink key={item.href} item={item} close={close}/>)}</nav><p className="mb-2 mt-7 px-3 text-[9px] font-bold uppercase tracking-[.14em] text-[#aaa]">Verwalten</p><nav className="grid gap-1">{manage.map(item => <NavLink key={item.href} item={item} close={close}/>)}</nav><div className="mt-auto"><Link href="/portal" className="mb-2 flex h-9 items-center gap-3 rounded-xl px-3 text-[12px] text-[#666663] hover:bg-[#ededeb]"><CircleHelp size={15}/> Kundenportal testen</Link><div className="border-t border-[#e4e4e1] pt-3"><button className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-[#ededeb]"><span className="grid size-8 place-items-center rounded-full bg-[#d8d0c4] text-[10px] font-bold">MH</span><span className="min-w-0 text-[11px]"><b className="block truncate">Mia Hoffmann</b><span className="text-[#999]">Administratorin</span></span><ChevronDown className="ml-auto text-[#888]" size={13}/></button></div></div></div>;
}

export function AppShell({ children, title, subtitle, action }: { children: React.ReactNode; title: string; subtitle?: string; action?: React.ReactNode }) {
  const [mobile, setMobile] = useState(false);
  return <div className="min-h-screen bg-white"><aside className="fixed inset-y-0 left-0 z-30 w-[224px] border-r border-[#e8e8e5] max-lg:hidden"><Sidebar/></aside>{mobile && <><button aria-label="Menü schließen" onClick={() => setMobile(false)} className="fixed inset-0 z-40 bg-black/25 lg:hidden"/><aside className="fixed inset-y-0 left-0 z-50 w-[260px] border-r border-[#ddd] shadow-xl lg:hidden"><Sidebar close={() => setMobile(false)}/></aside></>}<div className="lg:pl-[224px]"><header className="sticky top-0 z-20 flex h-16 items-center border-b border-[#ededeb] bg-white/90 px-5 backdrop-blur-xl lg:px-8"><button onClick={() => setMobile(true)} className="mr-3 grid size-9 place-items-center rounded-full hover:bg-[#eee] lg:hidden"><Menu size={18}/></button><div><h1 className="text-[14px] font-semibold tracking-[-.01em]">{title}</h1>{subtitle && <p className="mt-0.5 text-[10px] text-[#999]">{subtitle}</p>}</div><div className="ml-auto flex items-center gap-2"><button className="desktop-only flex h-9 w-[210px] items-center gap-2 rounded-full border border-[#e1e1de] px-3 text-[11px] text-[#999]"><Search size={14}/> Suchen <kbd className="ml-auto rounded border border-[#ddd] px-1 text-[9px]">⌘K</kbd></button>{action}<button className="relative grid size-9 place-items-center rounded-full border border-[#e2e2df]"><Bell size={14}/><span className="absolute right-1 top-1 size-1.5 rounded-full bg-[#b64a3c]"/></button></div></header><main className="mx-auto max-w-[1440px] p-5 lg:p-8">{children}</main></div></div>;
}

export function NewPostLink() {
  return <Link href="/dashboard/posts/new" className="flex h-9 items-center gap-2 rounded-full bg-black px-4 text-[11px] font-semibold text-white"><Plus size={14}/> <span className="max-sm:hidden">Neuer Post</span></Link>;
}
