import type { Metadata } from "next";
import { Cormorant_Garamond, Italiana, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "SIENNA — Italian Leather, Bangladeshi Soul",
  description:
    "Handcrafted full-grain leather footwear from Dhaka. A quiet rebellion against the disposable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${italiana.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
