import Link from "next/link";
import { Check } from "lucide-react";
import { MarketingNav } from "@/components/marketing-nav";

const plans = [
  { name: "Starter", price: 99, features: ["Bis zu 5 Kunden", "3 Teammitglieder", "100 GB Speicher", "Content-Kalender", "Kundenportal", "E-Mail-Benachrichtigungen"] },
  { name: "Agency", price: 149, popular: true, features: ["Bis zu 15 Kunden", "10 Teammitglieder", "500 GB Speicher", "Automatische Erinnerungen", "Erweiterte Filter", "Eigene Markenfarben"] },
  { name: "Pro", price: 199, features: ["Bis zu 40 Kunden", "Unbegrenztes Team", "1 TB Speicher", "Vollständiges White-Label", "Erweiterte Rollen", "Prioritäts-Support"] },
];

export default function Pricing() {
  return <main><MarketingNav/><section className="px-5 pb-24 pt-36"><div className="mx-auto max-w-[1120px]"><div className="mx-auto max-w-[690px] text-center"><p className="mb-4 text-[11px] font-bold uppercase tracking-[.15em] text-[#777]">Preise</p><h1 className="font-editorial text-[56px] leading-none tracking-[-.05em]">Einfach, transparent,<br/>monatlich kündbar.</h1><p className="mt-6 text-[15px] text-[#777]">14 Tage kostenlos testen. Keine Einrichtungsgebühr, keine Kreditkarte nötig.</p></div><div className="mt-16 grid gap-4 lg:grid-cols-3">{plans.map(plan => <article key={plan.name} className={`relative rounded-2xl border p-7 ${plan.popular ? "border-black shadow-float" : "border-[#e2e2df]"}`}>{plan.popular && <span className="absolute right-5 top-5 rounded-full bg-black px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-white">Beliebt</span>}<h2 className="text-[17px] font-semibold">{plan.name}</h2><div className="my-7"><span className="text-[43px] font-semibold tracking-[-.05em]">{plan.price} €</span><span className="text-[12px] text-[#888]"> / Monat</span></div><Link href="/register" className={`flex h-11 items-center justify-center rounded-full text-[12px] font-semibold ${plan.popular ? "bg-black text-white" : "border border-[#ddd]"}`}>14 Tage kostenlos</Link><div className="my-7 border-t border-[#e8e8e5]"/><div className="grid gap-4">{plan.features.map(f => <div key={f} className="flex items-center gap-3 text-[12px]"><span className="grid size-5 place-items-center rounded-full bg-[#f0f0ee]"><Check size={11}/></span>{f}</div>)}</div></article>)}</div></div></section></main>;
}
