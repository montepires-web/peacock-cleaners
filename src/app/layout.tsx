import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const theme = {
  "--navy": brand.colors.navy,
  "--navy-hover": brand.colors.navyHover,
  "--teal": brand.colors.teal,
  "--peacock": brand.colors.peacock,
  "--gold": brand.colors.gold,
  "--gold-wash": brand.colors.goldWash,
  "--ivory": brand.colors.ivory,
  "--sky": brand.colors.sky,
  "--paper": brand.colors.paper,
  "--white": brand.colors.white,
  "--muted": brand.colors.muted,
  "--line": brand.colors.line,
  "--danger": brand.colors.danger,
} as CSSProperties;

export const metadata: Metadata = {
  title: `${brand.name} | Home cleaning in Lynchburg`,
  description: `${brand.tagline} ${brand.heroLead} Packages start at $129 in ${brand.towns.join(", ")}.`,
  applicationName: brand.name,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: brand.colors.ivory,
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} style={theme}>
      <body>{children}</body>
    </html>
  );
}
