import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zhuochao Zhang — Finance & Accounting Specialist",
  description:
    "Portfolio prototype of a finance and accounting specialist. Fictional content and sample data only.",
  robots: {
    // Demo prototype with fictional content — keep it out of search engines.
    // Remove this block when the page goes live with real content.
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} bg-ivory font-sans text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
