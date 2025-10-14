import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Footer from "@/components/Footer";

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
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RD861RF2NN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RD861RF2NN');
          `}
        </Script>
        <meta name="google-site-verification" content="UAMsyPqXxDIkf62PNjwrnhRmOLPtmm2gc3XiQ71RKKE" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
