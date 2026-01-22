import type { Metadata } from "next";
import { Barlow, Kanit } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const barlow = Barlow({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow"
});

const kanit = Kanit({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600"],
  variable: "--font-kanit"
});

export const metadata: Metadata = {
  title: "Prospark Agency - Growth Partner for Scaling Brands",
  description: "Premium Digital Services for Enterprises & SMEs. SEO, Web Dev, Marketing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${kanit.variable} ${barlow.variable} font-body antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
