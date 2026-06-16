import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-dancing-script",
});

export const metadata: Metadata = {
  title: "AuraDevs | Crafting Award-Winning Digital Solutions",
  description: "Crafting Award-Winning Digital Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${cormorantGaramond.variable} ${dancingScript.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-white focus:text-black focus:ring-2 focus:ring-brand-orange focus:outline-none"
        >
          Skip to content
        </a>
        <div className="flex flex-col min-h-screen">
          <header className="flex-none">{/* Header Content Here */}</header>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <footer className="flex-none">{/* Footer Content Here */}</footer>
        </div>
      </body>
    </html>
  );
}
