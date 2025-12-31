import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoFlow | Enterprise Workflow Automation & Custom SaaS Solutions",
  description: "Eliminate manual effort and spreadsheet chaos. We build intelligent automation-first applications and API integrations for scalable business growth.",
  keywords: ["Workflow Automation", "Business Process Automation", "SaaS Development", "Python Automation", "MERN Stack Developer", "Real Estate CRM Automation"],
  openGraph: {
    title: "AutoFlow | Leading Automation Services",
    description: "Transforming manual workflows into scalable digital engines.",
    url: "https://yourportfolio.com",
    siteName: "AutoFlow",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Note: "scroll-smooth" is moved to globals.css 
          to keep the HTML tag clean for the compiler.
      */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}