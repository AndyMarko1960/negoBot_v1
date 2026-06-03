import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "ENS Negotiation & Influencing Companion",
  description: "ENS Negotiation and Influencing Companion — Agent-ready edition",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="h-full">
        <body className="min-h-full bg-white text-[#111827] font-sans antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
