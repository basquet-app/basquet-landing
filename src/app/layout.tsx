import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { SITE_URL } from "@/constants/env";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const TITLE = "Basquet: baskets of stocks, from $5";
const DESCRIPTION = "Buy a whole theme in one tap: curated baskets of tokenized stocks on Base. Share them, gift them, or copy what your friends own.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Basquet",
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, siteName: "Basquet", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#0b0c09" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
