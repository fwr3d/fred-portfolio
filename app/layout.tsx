import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Federico Barrera — Software Engineer",
  description:
    "Federico Barrera is a Purdue computer science student and part-time intern at Huroca, building web apps, simulations, and data tools.",
  openGraph: {
    title: "Federico Barrera — Software Engineer",
    description: "Web apps, simulations, and data tools by Federico Barrera.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
