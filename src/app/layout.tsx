import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import { AtlasProvider } from "@/components/AtlasProvider";
import { AppShell } from "@/components/AppShell";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PLAZZA — The home of digital discovery",
  description:
    "The home of digital discovery. Discover, review, and rank the world's best apps, websites, and digital products.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PLAZZA",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060608" },
    { media: "(prefers-color-scheme: light)", color: "#060608" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${geist.variable} ${geistMono.variable} ${montserrat.variable}`}
    >
      <body className="min-h-full bg-[#060608] md:bg-[#F8F9FA] text-[#202124] font-sans font-semibold selection:bg-[#1D4ED8]/20 selection:text-[#202124]">
        <AtlasProvider>
          <AppShell>{children}</AppShell>
        </AtlasProvider>
      </body>
    </html>
  );
}
