import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Transporte Vele — Professional Road Transport",
  description:
    "Professional courier and freight transport across Germany. Local and national road logistics with a modern fleet from 3.5t to 40t. 13+ years of experience.",
  keywords:
    "transport, logistics, freight, courier, road transport, Germany, Baden-Württemberg, Transporte Vele",
  openGraph: {
    title: "Transporte Vele — Professional Road Transport",
    description:
      "We move what matters. 13+ years of reliable road transport across Germany.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <body className="font-body bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
