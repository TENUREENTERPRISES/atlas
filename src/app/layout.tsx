import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AtlasProvider } from "@/components/AtlasProvider";
import { AppShell } from "@/components/AppShell";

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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#060608] md:bg-[#F8F9FA] text-[#202124] font-sans selection:bg-[#1A73E8]/20 selection:text-[#202124]">
        <AtlasProvider>
          <AppShell>{children}</AppShell>
        </AtlasProvider>
      </body>
    </html>
  );
}
