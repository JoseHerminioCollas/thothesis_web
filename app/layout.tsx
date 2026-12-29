import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thothesis.xyz"),
  title: {
    default: "THOTHESIS: crypto market intelligence, visualized",
    template: "%s | THOTHESIS",
  },
  description:
    "THOTHESIS is building interactive charts that help people explore and understand crypto markets. Coming soon.",
  openGraph: {
    title: "THOTHESIS",
    description:
      "Crypto market intelligence through interactive data visualization. Coming soon.",
    type: "website",
  },
};

export const viewport: Viewport = { colorScheme: "light dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
