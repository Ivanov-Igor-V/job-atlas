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
  title: "Job Atlas",
  description: "The platform that can help to find a jobs",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-sky-200 h-full antialiased`}
    >
      <body className="min-h-full flex flex-col p-2">
        <div className="container mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
