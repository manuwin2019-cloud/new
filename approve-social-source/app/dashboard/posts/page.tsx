import { AppShell, NewPostLink } from "@/components/app-shell";
import { PostsTable } from "@/components/posts-table";
export default function PostsPage(){ return <AppShell title="Posts" subtitle="35 Posts · 8 offen" action={<NewPostLink/>}><PostsTable/></AppShell> }
