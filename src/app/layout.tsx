import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SaltAI — decentralized AI funding",
  description: "Hero + metrics with smooth scroll-in animation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-black">{children}</body>
    </html>
  );
}
