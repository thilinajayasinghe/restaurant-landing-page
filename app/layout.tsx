import type { Metadata } from "next";
import { Cinzel, Josefin_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["100", "300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-josefin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ember — A Fine Dining Tasting Experience",
  description:
    "An intimate tasting menu restaurant where fire and forest meet at the plate. Reserve your table at Ember.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${josefinSans.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
