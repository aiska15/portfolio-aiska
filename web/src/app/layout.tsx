import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: PORTFOLIO_DATA.meta.title,
  description: PORTFOLIO_DATA.meta.description,
  openGraph: {
    title: PORTFOLIO_DATA.meta.title,
    description: PORTFOLIO_DATA.meta.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#06141B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy-950 text-silver-200 font-sans selection:bg-slate-800 selection:text-silver-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:border focus:border-steel-600 focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-silver-200 focus:outline-2 focus:outline-offset-2 focus:outline-silver-400"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
