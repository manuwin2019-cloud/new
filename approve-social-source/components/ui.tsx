import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { PostStatus } from "@/lib/types";

export function LogoMark({ inverse = false }: { inverse?: boolean }) {
  return <span className={cn("grid size-8 place-items-center rounded-full border text-[13px] font-bold tracking-[-.05em]", inverse ? "border-white/80 text-white" : "border-black text-black")}>AP</span>;
}

export function Button({ className, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  return <button className={cn("focus-ring inline-flex h-9 items-center justify-center gap-2 rounded-full px-4 text-[13px] font-semibold transition disabled:pointer-events-none disabled:opacity-45", variant === "primary" && "bg-[#111] text-white hover:bg-[#303030]", variant === "secondary" && "border border-[#dededb] bg-white text-[#191919] hover:bg-[#f5f5f3]", variant === "ghost" && "text-[#555] hover:bg-[#ededeb] hover:text-black", variant === "danger" && "bg-[#a13c32] text-white hover:bg-[#8c3028]", className)} {...props} />;
}

export function IconButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn("focus-ring grid size-9 place-items-center rounded-full border border-[#e2e2df] bg-white text-[#555] transition hover:bg-[#f2f2f0] hover:text-black", className)} {...props} />;
}

export function StatusBadge({ status }: { status: PostStatus }) {
  const style: Record<PostStatus, string> = {
    "Draft": "bg-[#efefed] text-[#666]",
    "Ready for Review": "bg-[#eaf1f8] text-[#3c5f8a]",
    "Sent for Approval": "bg-[#fff5d8] text-[#8b5d08]",
    "Changes Requested": "bg-[#fbecea] text-[#a13c32]",
    "Approved": "bg-[#e9f6ee] text-[#19764a]",
    "Scheduled": "bg-[#eeeafb] text-[#5f4c94]",
    "Published": "bg-[#e8f4f3] text-[#226762]",
    "Archived": "bg-[#efefed] text-[#777]",
  };
  return <span className={cn("inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap", style[status])}>{status}</span>;
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <label className="grid gap-2 text-[12px] font-semibold text-[#464643]">{label}{children}{hint && <span className="font-normal text-[#868682]">{hint}</span>}</label>;
}

export const inputClass = "focus-ring h-10 w-full rounded-xl border border-[#dededb] bg-white px-3 text-[13px] font-normal text-black placeholder:text-[#aaa] outline-none transition focus:border-[#999]";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-[#e5e5e2] bg-white", className)} {...props} />;
}

export function MediaArtwork({ tone, className, title }: { tone: "sand" | "ink" | "sage" | "sky" | "rose"; className?: string; title?: string }) {
  const tones = {
    sand: "from-[#d5c6ad] to-[#f2eadc] text-[#3d3020]",
    ink: "from-[#111] to-[#565656] text-white",
    sage: "from-[#819286] to-[#dce3dc] text-[#17221a]",
    sky: "from-[#8ba5b4] to-[#e1eaee] text-[#1e3037]",
    rose: "from-[#b9857e] to-[#ead9d3] text-[#412622]",
  };
  return <div className={cn("relative isolate overflow-hidden bg-gradient-to-br", tones[tone], className)}>
    <div className="absolute inset-0 opacity-35" style={{ backgroundImage: "radial-gradient(circle at 30% 25%, white 0 2%, transparent 2.5%), radial-gradient(circle at 72% 70%, currentColor 0 1%, transparent 1.5%)", backgroundSize: "70px 70px, 90px 90px" }} />
    <div className="absolute left-[12%] top-[12%] h-[58%] w-[44%] -rotate-6 rounded-[45%_45%_15%_15%] border border-current/25 bg-white/20 backdrop-blur-sm" />
    <div className="absolute bottom-[12%] right-[10%] h-[48%] w-[36%] rotate-6 rounded-[50%_50%_12%_12%] border border-current/20 bg-black/5" />
    <div className="absolute inset-x-5 bottom-5 z-10 text-[11px] font-bold uppercase tracking-[.18em]">{title ?? "Studio Edit"}</div>
  </div>;
}
