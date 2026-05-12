import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

export const metadata: Metadata = {
  title: {
    default: "Rocky Mountain K9 | Colorado's Premier Dog Care — 5 Locations",
    template: "%s | Rocky Mountain K9",
  },
  description: "Award-winning dog boarding, daycare, grooming, training & spa at 5 Colorado locations: Denver, Boulder, Fort Collins, Colorado Springs & Aurora. Join the K9 Club and save 20%.",
  keywords: ["dog boarding Colorado", "dog daycare Denver", "pet grooming Boulder", "dog training Fort Collins", "K9 Club membership"],
  openGraph: {
    siteName: "Rocky Mountain K9",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FAF7F2]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
