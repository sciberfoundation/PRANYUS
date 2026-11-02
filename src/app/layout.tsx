import type { Metadata } from "next";
import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-hindi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PRANYUS | Pranam Narmada Yuva Sangh",
  description:
    "Grassroots non-profit organization working towards sustainable development and empowerment of rural and tribal communities in Madhya Pradesh across Health, Education, Environment, and Livelihood.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
