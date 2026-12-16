import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NavbarContent from "@/components/Global/NavbarContent";


import "./globals.css";
import FooterContent from "@/components/Global/FooterContent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pixel Labs | UX Engineering & Digital Product Studio",
  description:
    "Pixel Labs HCI Group Project — Designing Lotus Cashflows, a responsive mobile-money workspace for small businesses and group treasurers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050208] text-white">
        <NavbarContent />
        <main className="flex-1">{children}</main>
        <FooterContent />
      </body>
    </html>
  );
}
