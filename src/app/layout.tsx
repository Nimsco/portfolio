import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nimesh Joshi — Developer Portfolio",
  description:
    "Portfolio of Nimesh Joshi, a computing graduate with quality assurance experience and a focus on thoughtful web development.",
  applicationName: "Nimesh Joshi Portfolio",
  openGraph: {
    title: "Nimesh Joshi — Developer Portfolio",
    description: "A computing graduate exploring web development with a quality-minded approach.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080B13",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plexSans.variable} ${jetBrainsMono.variable}`}>
      <body><MotionConfig reducedMotion="user">{children}</MotionConfig></body>
    </html>
  );
}
