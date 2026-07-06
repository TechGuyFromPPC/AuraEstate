import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "../components/navbar"; // <--- Import our new component
import "./globals.css";
import Footer from "../components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Palawan Real Estate Services - Lavishnest Realty",
  description: "Buy, Sell, and Lease properties in Palawan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
            {/* Globally rendered header context */}
        <Navbar />
        
        {/* Top-padding margin block pushes child layouts safely below the fixed header container */}
        <main className="pt-16">
          {children}
        </main>
        <Footer /> {/* 2. Inject Footer here */}
      </body>
    </html>
  );
}