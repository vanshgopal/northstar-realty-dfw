import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexora-ai-agency-teal.vercel.app"),
  title: {
    default: "Nexora AI | AI Automation, Agents & Digital Systems",
    template: "%s | Nexora AI"
  },
  description: "Nexora AI designs and builds practical AI automation, AI agents, websites, applications, and connected business systems.",
  openGraph: {
    title: "Nexora AI | Build Smarter. Automate Better. Grow Faster.",
    description: "Practical AI automation, intelligent assistants, websites, and digital systems for modern businesses.",
    url: "https://nexora-ai-agency-teal.vercel.app",
    siteName: "Nexora AI",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
