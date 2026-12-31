import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Globe } from "lucide-react";
import Link from 'next/link'
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Job Atlas",
  description: "The platform that can help to find a jobs",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-sky-200 h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="flex items-center p-4 bg-white border-b">
          <Link href="/">
            <Globe className="text-blue-600" />
          </Link>
          <h1 className="font-bold ms-2 text-lg">Job Atlas</h1>
        </header>
        <div className="container mx-auto p-2">{children}</div>
      </body>
    </html>
  );
}
