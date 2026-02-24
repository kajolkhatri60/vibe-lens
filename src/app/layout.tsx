import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "VibeLens — Your Taste, Decoded. Your World, Unified.",
  description: "VibeLens is the world's first Cross-Domain AI Taste Engine. Stop browsing. Start discovering. Connect your favorite movies, music, and books to curate your next travel destination.",
  keywords: ["VibeLens", "AI recommendations", "taste engine", "cross-domain AI", "music", "movies", "travel"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
