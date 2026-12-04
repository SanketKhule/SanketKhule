import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanket Khule | Full Stack Developer",
  description:
    "The portfolio of Sanket Khule, a full stack developer building refined web, mobile, backend, and data-driven products.",
  keywords: [
    "Sanket Khule",
    "Full Stack Developer",
    "MERN Stack",
    "React Native",
    "Next.js Developer",
    "Portfolio 2026",
  ],
  authors: [{ name: "Sanket Khule" }],
  openGraph: {
    title: "Sanket Khule | Full Stack Developer",
    description:
      "Full stack developer building responsive, scalable web and mobile applications with clean UI/UX, robust APIs, and performance-first engineering.",
    type: "website",
    locale: "en_IN",
    siteName: "Sanket Khule",
  },
  twitter: {
    card: "summary",
    title: "Sanket Khule | Full Stack Developer",
    description:
      "Full stack developer building responsive, scalable web and mobile applications with clean UI/UX, robust APIs, and performance-first engineering.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090D17",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
