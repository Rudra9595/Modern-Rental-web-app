import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Luxurious Hotel – Find Unique Places to Stay",
  description: "Discover and book unique properties around the world. Rent cottages, lofts, beach houses and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-100 py-6 mt-12">
          <p className="text-center text-xs text-gray-400">
            © 2026 Luxurious Hotel · Built with Next.js & Supabase
          </p>
        </footer>
      </body>
    </html>
  );
}
