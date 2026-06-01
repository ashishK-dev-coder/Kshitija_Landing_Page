import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Wellness with Kshitija | Prenatal Fitness",
    template: "%s | Wellness with Kshitija",
  },
  description:
    "A personalized prenatal fitness program for modern women. Stay active, strong, and pain-free throughout your pregnancy.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-neutral-50 text-neutral-800">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
