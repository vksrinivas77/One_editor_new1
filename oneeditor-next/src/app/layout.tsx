import type { Metadata } from "next";
import "../styles/globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "OneEditor — We Don't Just Make Content. We Grow Businesses.",
  description: "Growth-focused content agency offering Video Editing, SEO, Website Creation, and Social Media Management.",
  openGraph: {
    title: "OneEditor — Growth-Focused Content Agency",
    description: "Video Editing · SEO · Website Creation · Social Media Management",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

