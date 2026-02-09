import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Past2Present | History & Science Short Videos",
  description: "Exploring history and science through engaging short-form videos. Follow Past2Present on YouTube, TikTok, and Facebook for captivating content that brings the past to life.",
  keywords: ["history", "science", "short videos", "educational content", "Past2Present", "history shorts", "science facts"],
  authors: [{ name: "Past2Present" }],
  creator: "Past2Present",
  publisher: "Past2Present",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Past2Present",
    title: "Past2Present | History & Science Short Videos",
    description: "Exploring history and science through engaging short-form videos. Follow Past2Present on YouTube, TikTok, and Facebook.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Past2Present - History & Science Short Videos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Past2Present | History & Science Short Videos",
    description: "Exploring history and science through engaging short-form videos.",
    images: ["/og-image.jpg"],
    creator: "@past2present",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  metadataBase: new URL("https://past2present.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
