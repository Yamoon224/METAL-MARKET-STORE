import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Toaster } from "@/components/layout/Toaster";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { SiteFooter } from "@/features/settings/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "Metal Market",
  description: "Matériaux de construction en Côte d'Ivoire — fer à béton, tôles, quincaillerie.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pb-16 md:pb-0">
        <Providers>
          <SiteHeader />
          {children}
          <SiteFooter />
          <FloatingContact />
          <CartDrawer />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
