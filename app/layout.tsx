import { tersedia } from "@/components/assets";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "PT. Sukses Maju Transport",
  description:
    "Sewa CDE Standar, CDE Long, CDD Standar dan APV Box di DKI Jakarta, Banten dan Jawa Barat dengan kontrak bulanan atau tahunan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-brand-50 text-brand-950">
        <Navbar logo={tersedia("/logoSMT.png")} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
