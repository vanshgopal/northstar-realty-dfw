import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northstar Realty DFW | Find Your Place in North Texas",
  description: "Explore homes across Dallas–Fort Worth and connect with the Northstar Realty team.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}