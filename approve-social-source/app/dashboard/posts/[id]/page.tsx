import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PostDetail } from "@/components/post-detail";
import { posts } from "@/lib/demo-data";
import { notFound } from "next/navigation";

export default async function PostPage({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params; const post = posts.find(p=>p.id===id); if(!post) notFound();
  return <AppShell title={post.title} subtitle={post.client}><Link href="/dashboard/posts" className="mb-6 inline-flex items-center gap-2 text-[11px] text-[#777]"><ArrowLeft size={13}/> Zurück zu Posts</Link><PostDetail post={post}/></AppShell>;
}
