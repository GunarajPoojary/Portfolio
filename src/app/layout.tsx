import type { Metadata, Viewport } from "next";
import { Kalam, Patrick_Hand, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { author } from "@/data/author";
import { SketchDefs } from "@/components/sketch/SketchDefs";
import { RoughBoxes } from "@/components/sketch/RoughBoxes";

// Virgil (the main hand-drawn font) is loaded from /public/fonts/Virgil.woff2 in globals.css.
// These three are the fallbacks / mono font from the design.
const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const patrick = Patrick_Hand({
  variable: "--font-patrick",
  subsets: ["latin"],
  weight: "400",
});
const jetbrains = JetBrains_Mono({
  variable: "--font-jb",
  subsets: ["latin"],
  weight: "500",
});

export const metadata: Metadata = {
  title: `${author.name} – ${author.title}`,
  description: author.bio,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${kalam.variable} ${patrick.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SketchDefs />
        {children}
        <RoughBoxes />
      </body>
    </html>
  );
}
