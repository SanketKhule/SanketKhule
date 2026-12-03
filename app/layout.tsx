import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Gantari, Instrument_Serif, Martian_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const gantari = Gantari({
  variable: "--font-gantari",
  subsets: ["latin"],
  display: "swap",
});

const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanket Khule | Full Stack Developer",
  description:
    "AETHER / 09 — an organic futurist portfolio for Sanket Khule, full stack developer across web, mobile, backend, database, and data-driven work.",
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
  themeColor: "#121C1B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${bodoni.variable} ${gantari.variable} ${martianMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
