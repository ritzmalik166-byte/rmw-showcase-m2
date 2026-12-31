import type { Metadata } from "next";
import { Azeret_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const switzer = localFont({
  variable: "--font-switzer",
  src: [
    { path: "./fonts/Switzer-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Switzer-Medium.woff2", weight: "500", style: "normal" },
  ],
});

const azeret = Azeret_Mono({
  variable: "--font-azeret",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "4:DESIGN - Branding agency from New Delhi",
  description:
    "Branding agency in New Delhi, working globally across strategy, naming, identity, packaging, spaces, film and digital.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${switzer.variable} ${azeret.variable} antialiased`}>
      <body className="font-sans">
        <SmoothScroll />
        <Header />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
