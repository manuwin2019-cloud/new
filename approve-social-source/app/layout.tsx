import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Approve — Content-Freigaben ohne Chaos",
  description: "Die zentrale Freigabeplattform für Social-Media-Agenturen.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body><Toaster richColors position="bottom-right" />{children}</body></html>;
}
