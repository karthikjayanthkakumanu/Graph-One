import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AppInitializer from "../components/AppInitializer";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GraphOne - Intelligence Layer for the AI Economy",
  description: "Track funding rounds, investor portfolios, trending AI products, and real-time capital flows in the generative AI space.",
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <AppInitializer>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </AppInitializer>
      </body>
    </html>
  );
}
