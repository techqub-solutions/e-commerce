import type { Metadata } from "next";
import { Inter, Instrument_Sans } from "next/font/google";
import type { PropsWithChildren } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AppProviders } from "@/components/providers/app-providers";
import { defaultMetadata } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${instrument.variable}`}>
        <AppProviders>
          <div className="relative overflow-x-hidden">
            <div className="pointer-events-none fixed inset-x-0 top-[-18rem] z-0 mx-auto h-[36rem] w-[36rem] rounded-full bg-[var(--glow)] blur-[140px]" />
            <div className="relative z-10">
              <SiteHeader />
              <main>{children}</main>
              <SiteFooter />
            </div>
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
