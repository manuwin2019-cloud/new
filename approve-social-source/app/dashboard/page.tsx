import { AppShell, NewPostLink } from "@/components/app-shell";
import { DashboardOverview } from "@/components/dashboard-overview";

export default function DashboardPage() { return <AppShell title="Übersicht" subtitle="Apex Social" action={<NewPostLink/>}><DashboardOverview/></AppShell>; }
