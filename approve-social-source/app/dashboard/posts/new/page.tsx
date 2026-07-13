import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { NewPostForm } from "@/components/new-post-form";
export default function NewPostPage(){ return <AppShell title="Neuer Post" subtitle="Entwurf"><div className="mb-6"><Link href="/dashboard/posts" className="inline-flex items-center gap-2 text-[11px] text-[#777] hover:text-black"><ArrowLeft size={13}/> Zurück zu Posts</Link></div><NewPostForm/></AppShell> }
