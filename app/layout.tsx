import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { HoverSound } from "@/components/HoverSound";
import { profile } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name}, ${profile.role}`,
  description: profile.intro,
};

export const viewport: Viewport = {
  themeColor: "#121212",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        {children}
        <HoverSound />
      </body>
    </html>
  );
}
