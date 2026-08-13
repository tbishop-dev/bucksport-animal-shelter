import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs'
import "./globals.css";
import Link from 'next/link';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pet Adoption App",
  description: "Find your new best friend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          
          {/* THE NEW NAVIGATION BAR */}
          <nav className="bg-white shadow-sm p-4 border-b">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
              <Link href="/" className="text-xl font-bold text-gray-900">
                Bucksport Animal Shelter
              </Link>
              <div className="flex gap-6 font-medium text-gray-600">
                <Link href="/pets" className="hover:text-blue-600 transition-colors">Adopt a Pet</Link>
                <Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link>
              </div>
            </div>
          </nav>

          {/* PAGE CONTENT GOES HERE */}
          <main className="flex-grow">
            {children}
          </main>
          
        </body>
      </html>
    </ClerkProvider>
  );
}