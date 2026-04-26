import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/nav";
import CursorGlow from "@/components/cursor-glow";
import ScrollSpy from "@/components/scroll-spy";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Wellvector — Honoring the legacy. Powering the future.",
  description:
    "Wellvector transforms decades of forgotten well files into instant, actionable intelligence. AI for the petroleum industry.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
        >
          <div className="grid-overlay" aria-hidden="true" />
          <CursorGlow />
          <Nav />
          <ScrollSpy />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
