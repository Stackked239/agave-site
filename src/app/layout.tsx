import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agave Mexican Restaurant | Best Mexican Food in Gastonia, NC",
  description:
    "Gastonia's premier Mexican restaurant serving authentic traditional cuisine with bold flavors, fresh ingredients, and signature margaritas. Dine-in, takeout, catering & delivery.",
  keywords:
    "Mexican restaurant, Gastonia NC, authentic Mexican food, margaritas, catering, birria tacos, street tacos",
  openGraph: {
    title: "Agave Mexican Restaurant | Gastonia, NC",
    description:
      "Authentic Mexican cuisine with bold flavors and fresh ingredients. Gastonia's go-to spot for traditional Mexican food.",
    url: "https://www.eatdrinkagave.com",
    siteName: "Agave Mexican Restaurant",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-[#0e0e0e] text-agave-cream`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
