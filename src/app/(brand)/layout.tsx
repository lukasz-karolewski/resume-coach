import type { Viewport } from "next";
import { Reenie_Beanie, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";

import { siteConfig } from "~/app/site-config";
import { cn } from "~/lib/utils";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

const reenieBeanie = Reenie_Beanie({
  subsets: ["latin"],
  variable: "--font-reenie-beanie",
  weight: "400",
});

export const viewport: Viewport = {
  themeColor: siteConfig.brandThemeColor,
};

export default function BrandLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        "brand-theme min-h-dvh min-w-0 bg-background font-ui text-foreground",
        sourceSans.variable,
        reenieBeanie.variable,
      )}
    >
      {children}
    </div>
  );
}
