import type { Client, SocialPost } from "@/lib/types";

export const posts: SocialPost[] = [
  { id: "p1", title: "Sommerkollektion – Launch", client: "North Studio", platform: "Instagram", status: "Sent for Approval", publishAt: "2026-07-15T18:30:00", owner: "Mia", caption: "Sonne auf der Haut, Leichtigkeit im Gepäck. Unsere neue Sommerkollektion ist da. Entdecke die Pieces, die bleiben. ☀️\n\n#northstudio #summeredit", mediaTone: "sand", unread: true, comments: 3 },
  { id: "p2", title: "Founder Story", client: "Kern & Co.", platform: "LinkedIn", status: "Changes Requested", publishAt: "2026-07-16T09:00:00", owner: "Noah", caption: "Was als Skizze am Küchentisch begann, ist heute ein Team aus zwölf Menschen. Ein ehrlicher Blick hinter die Kulissen.", mediaTone: "ink", unread: true, comments: 5 },
  { id: "p3", title: "Morning Ritual Reel", client: "Morrow Coffee", platform: "Instagram", status: "Approved", publishAt: "2026-07-17T07:45:00", owner: "Mia", caption: "Slow mornings, good coffee. Drei kleine Rituale für einen ruhigeren Start in den Tag.", mediaTone: "sage", comments: 1 },
  { id: "p4", title: "Studio Tour", client: "Atelier Noma", platform: "TikTok", status: "Scheduled", publishAt: "2026-07-19T17:00:00", owner: "Eli", caption: "Komm mit ins Atelier: vom ersten Strich bis zum fertigen Objekt.", mediaTone: "sky", comments: 0 },
  { id: "p5", title: "Customer Routine", client: "Morrow Coffee", platform: "Instagram", status: "Ready for Review", publishAt: "2026-07-22T08:15:00", owner: "Noah", caption: "Die besten Routinen sind die, auf die man sich freut.", mediaTone: "rose", comments: 2 },
];

export const clients: Client[] = [
  { id: "c1", name: "North Studio", contact: "Lena Hoffmann", email: "lena@northstudio.de", posts: 18, awaiting: 2, tone: "#2f3934" },
  { id: "c2", name: "Morrow Coffee", contact: "Jona Weiss", email: "jona@morrow.coffee", posts: 24, awaiting: 1, tone: "#8b6c4e" },
  { id: "c3", name: "Kern & Co.", contact: "Sarah Kern", email: "sarah@kern.co", posts: 12, awaiting: 3, tone: "#171717" },
  { id: "c4", name: "Atelier Noma", contact: "Nora Marx", email: "nora@noma.studio", posts: 9, awaiting: 0, tone: "#596b7e" },
];
