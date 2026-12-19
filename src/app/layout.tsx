import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://northstar-realty-dfw-9c2y.vercel.app"),
  title: {
    default: "Northstar Realty DFW | Find Your Place in North Texas",
    template: "%s | Northstar Realty DFW"
  },
  description: "Explore illustrative home styles across Dallas–Fort Worth and connect with the Northstar Realty DFW demonstration team.",
  openGraph: {
    title: "Northstar Realty DFW | Find Your Place in North Texas",
    description: "A demonstration real-estate website and AI-powered enquiry experience for the Dallas–Fort Worth area.",
    url: "https://northstar-realty-dfw-9c2y.vercel.app",
    siteName: "Northstar Realty DFW",
    type: "website"
  },
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
