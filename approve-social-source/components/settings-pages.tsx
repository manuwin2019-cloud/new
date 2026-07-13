"use client";
import { useState } from "react"; import { Check, CreditCard, Mail, MoreHorizontal, Plus, Shield, Trash2, Upload } from "lucide-react"; import { toast } from "sonner"; import { Button, Card, Field, inputClass } from "@/components/ui";

export function Notifications() {
  const [items, setItems] = useState([1, 2, 3, 4]);
  const copy = [
    { t: "Neuer Kommentar von Lena", d: "North Studio · Sommerkollektion – Launch", time: "vor 12 Min.", tone: "bg-[#fff5d8]" },
    { t: "Post wurde freigegeben", d: "Morrow Coffee · Morning Ritual Reel", time: "vor 1 Std.", tone: "bg-[#e9f6ee]" },
    { t: "Änderungen angefordert", d: "Kern & Co. · Founder Story", time: "gestern", tone: "bg-[#fbecea]" },
    { t: "Freigabe überfällig", d: "North Studio · Product Detail", time: "vor 2 Tagen", tone: "bg-[#efefed]" },
  ];
  return (
    <Card className="mx-auto max-w-[820px] overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#eee] p-5">
        <div><h2 className="text-[13px] font-semibold">Benachrichtigungen</h2><p className="mt-1 text-[9px] text-[#999]">Die letzten 30 Tage</p></div>
        <button onClick={() => { setItems([]); toast.success("Alle als gelesen markiert"); }} className="text-[10px] font-semibold">Alle als gelesen</button>
      </div>
      {items.length > 0 ? (
        <div className="divide-y divide-[#eee]">
          {items.map((x, i) => {
            const notification = copy[i];
            return <div key={x} className="flex gap-4 p-5 hover:bg-[#fafaf9]">
              <span className={`mt-0.5 size-8 rounded-full ${notification.tone}`} />
              <div className="flex-1"><p className="text-[11px] font-semibold">{notification.t}</p><p className="mt-1 text-[10px] text-[#777]">{notification.d}</p><p className="mt-2 text-[8px] text-[#aaa]">{notification.time}</p></div>
              <button><MoreHorizontal size={14} className="text-[#999]" /></button>
            </div>;
          })}
        </div>
      ) : (
        <div className="p-16 text-center"><Check className="mx-auto mb-3 text-[#aaa]" /><p className="text-[12px] font-semibold">Alles erledigt</p><p className="mt-1 text-[10px] text-[#999]">Du hast keine ungelesenen Benachrichtigungen.</p></div>
      )}
    </Card>
  );
}

export function Team() {
  const [members, setMembers] = useState([
    { n: "Mia Hoffmann", e: "mia@apex.social", r: "Administratorin", i: "MH" },
    { n: "Noah Becker", e: "noah@apex.social", r: "Editor", i: "NB" },
    { n: "Eli Wagner", e: "eli@apex.social", r: "Editor", i: "EW" },
  ]);
  const invite = () => {
    setMembers([...members, { n: "Einladung ausstehend", e: "team@apex.social", r: "Editor", i: "+" }]);
    toast.success("Einladung versendet");
  };
  return <div className="mx-auto max-w-[900px]">
    <div className="mb-5 flex items-center justify-between"><div><h2 className="text-[14px] font-semibold">Teammitglieder</h2><p className="mt-1 text-[10px] text-[#999]">{members.length} von 10 Plätzen belegt</p></div><Button onClick={invite}><Plus size={13}/> Einladen</Button></div>
    <Card className="divide-y divide-[#eee]">
      {members.map((member, index) => <div key={`${member.e}-${index}`} className="grid grid-cols-[38px_1fr_auto] items-center gap-3 p-4">
        <span className="grid size-9 place-items-center rounded-full bg-[#e5e1d9] text-[9px] font-bold">{member.i}</span>
        <div><p className="text-[11px] font-semibold">{member.n}</p><p className="mt-1 text-[9px] text-[#999]">{member.e}</p></div>
        <div className="flex items-center gap-3"><select className="rounded-lg border border-[#ddd] bg-white p-2 text-[9px]" defaultValue={member.r}><option>Administratorin</option><option>Editor</option><option>Betrachter</option></select>{index > 0 && <button onClick={() => setMembers(members.filter((_, x) => x !== index))} className="grid size-8 place-items-center rounded-full hover:bg-[#fbecea]"><Trash2 size={13}/></button>}</div>
      </div>)}
    </Card>
  </div>;
}

export function Settings(){const[brand,setBrand]=useState("#111111");return <form onSubmit={e=>{e.preventDefault();toast.success("Einstellungen gespeichert")}} className="mx-auto grid max-w-[950px] gap-6 lg:grid-cols-[220px_1fr]"><nav className="grid content-start gap-1 text-[11px]"><button type="button" className="rounded-xl bg-[#eee] p-3 text-left font-semibold">Allgemein</button><button type="button" className="rounded-xl p-3 text-left text-[#777]">Branding</button><button type="button" className="rounded-xl p-3 text-left text-[#777]">E-Mails</button><button type="button" className="rounded-xl p-3 text-left text-[#777]">Sicherheit</button></nav><div className="grid gap-5"><Card className="p-6"><h2 className="text-[14px] font-semibold">Agenturprofil</h2><p className="mt-1 text-[9px] text-[#999]">Wird im Kundenportal und in E-Mails angezeigt.</p><div className="mt-6 flex items-center gap-4"><span className="grid size-14 place-items-center rounded-2xl bg-black text-[11px] font-bold text-white">AS</span><Button type="button" variant="secondary"><Upload size={12}/> Logo ändern</Button></div><div className="mt-6 grid gap-5 sm:grid-cols-2"><Field label="Agenturname"><input className={inputClass} defaultValue="Apex Social"/></Field><Field label="Portal-URL"><input className={inputClass} defaultValue="apex.approve.app"/></Field><Field label="Markenfarbe"><div className="flex gap-2"><input type="color" value={brand} onChange={e=>setBrand(e.target.value)} className="h-10 w-12 rounded-xl border border-[#ddd] p-1"/><input className={inputClass} value={brand} onChange={e=>setBrand(e.target.value)}/></div></Field><Field label="E-Mail-Absender"><input className={inputClass} defaultValue="Apex Social"/></Field></div><Button className="mt-6" type="submit">Änderungen speichern</Button></Card><Card className="p-6"><div className="flex gap-3"><Shield size={17}/><div><h3 className="text-[12px] font-semibold">Datenschutz & Sicherheit</h3><p className="mt-1 text-[9px] leading-4 text-[#888]">Sitzungen laufen nach 30 Tagen ab. Alle Kundeninhalte sind durch Row Level Security getrennt.</p></div></div></Card></div></form>}

export function Billing(){return <div className="mx-auto max-w-[900px]"><Card className="overflow-hidden"><div className="flex flex-col justify-between gap-5 bg-[#111] p-6 text-white sm:flex-row sm:items-center"><div><span className="rounded-full bg-white/15 px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider">Agency Plan</span><h2 className="mt-4 text-[25px] font-semibold">149 € <span className="text-[11px] font-normal text-white/50">/ Monat</span></h2><p className="mt-1 text-[10px] text-white/55">Nächste Abrechnung am 1. August 2026</p></div><Button variant="secondary" onClick={()=>toast.success("Polar-Kundenportal wird geöffnet")}>Plan verwalten</Button></div><div className="grid gap-px bg-[#eee] sm:grid-cols-3">{[["Kunden","12 / 15"],["Team","3 / 10"],["Speicher","68 / 500 GB"]].map(([a,b])=><div key={a} className="bg-white p-5"><p className="text-[9px] text-[#999]">{a}</p><p className="mt-2 text-[16px] font-semibold">{b}</p><div className="mt-3 h-1 rounded-full bg-[#eee]"><div className="h-full w-2/3 rounded-full bg-black"/></div></div>)}</div></Card><div className="mt-6 grid gap-6 md:grid-cols-2"><Card className="p-5"><h3 className="flex items-center gap-2 text-[12px] font-semibold"><CreditCard size={14}/> Zahlungsmethode</h3><div className="mt-5 flex items-center rounded-xl border border-[#eee] p-4"><span className="rounded bg-[#111] px-2 py-1 text-[9px] font-bold text-white">VISA</span><span className="ml-3 text-[10px]">•••• 4242</span><span className="ml-auto text-[9px] text-[#999]">08/28</span></div></Card><Card className="p-5"><h3 className="flex items-center gap-2 text-[12px] font-semibold"><Mail size={14}/> Rechnungsadresse</h3><p className="mt-5 text-[10px] leading-5 text-[#666]">Apex Social GmbH<br/>Torstraße 112<br/>10119 Berlin</p></Card></div></div>}
