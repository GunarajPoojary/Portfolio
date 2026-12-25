import { author } from "@/data/author";
import type { Metadata, Viewport } from "next";
import { Gochi_Hand, Patrick_Hand, Permanent_Marker } from "next/font/google";
import "./globals.css";
// import { PalettePanel } from "@/components/ui/PalettePanel";
import { SketchDefs } from "@/components/ui/SketchDefs";

const marker = Permanent_Marker({ variable: "--font-marker", subsets: ["latin"], weight: "400" });
const gochi = Gochi_Hand({ variable: "--font-gochi", subsets: ["latin"], weight: "400" });
const patrick = Patrick_Hand({ variable: "--font-patrick", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: `${author.name} | ${author.title} Portfolio`,
  description: author.bio,
  other: { "darkreader-lock": "true" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${marker.variable} ${gochi.variable} ${patrick.variable}`}>
      <body>
        <SketchDefs />
        {children}
        {/* <PalettePanel /> */}
      </body>
    </html>
  );
}
