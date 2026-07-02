import type { Metadata } from "next";
import { Space_Mono, Inter } from "next/font/google";
import "./globals.css";
import { author } from "@/data/author";

const spaceMono = Space_Mono({
  variable: "--font-display",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${author.name} — ${author.title}`,
  description: author.bio,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
<<<<<<< Updated upstream
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${inter.variable} h-full antialiased`}
    >
=======
    <html lang="en" className={`${spaceMono.variable} ${inter.variable} h-full antialiased bg-background`}>
>>>>>>> Stashed changes
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}