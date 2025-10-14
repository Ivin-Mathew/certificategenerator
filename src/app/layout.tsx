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
  title: "Certificate Generator",
  description:
    "Create, customize, and generate professional certificates online with our easy-to-use Certificate Generator tool. Perfect for awards, achievements, and events.",
  keywords: [
    "certificate generator",
    "custom certificates",
    "online certificate maker",
    "award certificates",
    "professional certificates",
  ],
  openGraph: {
    title: "Certificate Generator",
    description: "Generate custom certificates effortlessly with our online tool.",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
