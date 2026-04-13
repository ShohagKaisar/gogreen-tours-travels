import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Go Green Tours & Travels | Explore Bangladesh's Natural Beauty",
  description: "Discover Bangladesh's breathtaking landscapes with Go Green Tours & Travels. Cox's Bazar, Sundarbans, Sylhet, and more. Book your dream adventure today!",
  keywords: ["Go Green Tours", "Bangladesh travel", "Cox's Bazar", "Sundarbans", "travel agency", "Bangladesh tourism", "tour packages"],
  authors: [{ name: "Go Green Tours & Travels" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Go Green Tours & Travels",
    description: "Discover Bangladesh's breathtaking landscapes with Go Green Tours & Travels",
    siteName: "Go Green Tours & Travels",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
