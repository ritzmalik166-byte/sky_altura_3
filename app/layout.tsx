import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SKYA ALTURA | The Extraordinary Is Everyday",
  description:
    "Discover SKYA ALTURA, a premium residential project by SKYA, envisioned around extraordinary everyday experiences. Explore exquisite 3 & 4 BHK residences.",
};

export const viewport: Viewport = {
  themeColor: "#162c23",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript>
          <style>{`.loader{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
