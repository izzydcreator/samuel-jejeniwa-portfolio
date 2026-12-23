import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { AmbientBackground } from "@/components/ambient-background";
import { portfolioConfig } from "@/config/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const siteUrl = "https://samuel-jejeniwa-portfolio.vercel.app"; // TODO: replace after adding a custom domain, if desired

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${portfolioConfig.personal.name} — Creative Portfolio`,
  description: portfolioConfig.personal.bio,
  applicationName: `${portfolioConfig.personal.name} Portfolio`,
  openGraph: {
    title: `${portfolioConfig.personal.name} — Creative Portfolio`,
    description: portfolioConfig.personal.tagline,
    url: siteUrl,
    siteName: `${portfolioConfig.personal.name} Portfolio`,
    locale: "en_NG",
    type: "website",
    images: [{ url: portfolioConfig.personal.photo, width: 1200, height: 630, alt: portfolioConfig.hero.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioConfig.personal.name} — Creative Portfolio`,
    description: portfolioConfig.personal.tagline,
    images: [portfolioConfig.personal.photo],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: portfolioConfig.theme.accentColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const themeStyles = {
    "--accent": portfolioConfig.theme.accentColor,
    "--accent-soft": portfolioConfig.theme.accentSoft,
  } as CSSProperties;

  return (
    <html lang="en" suppressHydrationWarning style={themeStyles}>
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AmbientBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
