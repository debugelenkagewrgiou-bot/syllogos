
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/navigation";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»",
  description:
    "Η Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης» διατηρεί ζωντανή την κρητική παράδοση από το 1949.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="el"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <HalftoneWordmarkFooter/>
      </body>
    </html>
  );
}
