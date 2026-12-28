import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Games — Your Arcade",
  description: "A personal arcade for discovering and playing independent games."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}