import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteNavbar } from "@/components/blocks/site-navbar";
import { SiteFooter } from "@/components/blocks/site-footer";

// Body face: Inter — high-legibility neutral grotesque, excellent screen rendering.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Display/heading face: Instrument Serif — refined contemporary serif.
// Signals established authority without dated law-firm heaviness.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://northcrestadvisors.com"),
  title: {
    template: "%s | Northcrest Advisors",
    default: "Northcrest Advisors — Accounting, Tax & Advisory",
  },
  description:
    "Tax, bookkeeping, and advisory services built for growing businesses that need a financial partner, not just a number cruncher.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://northcrestadvisors.com",
    siteName: "Northcrest Advisors",
    title: "Northcrest Advisors — Accounting, Tax & Advisory",
    description:
      "Tax, bookkeeping, and advisory services built for growing businesses that need a financial partner, not just a number cruncher.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Northcrest Advisors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Northcrest Advisors — Accounting, Tax & Advisory",
    description:
      "Tax, bookkeeping, and advisory services built for growing businesses that need a financial partner, not just a number cruncher.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/*
          transparentUntilScrolled=true: navbar starts transparent over the
          home page's dark hero, then gains a white background on scroll.
          On inner pages the hero background is gray-950 (not full-bleed), so
          the white navbar looks correct immediately — the transparency is
          barely perceptible on dark inner headers. If you want inner pages
          to always show the white bar instantly, pass transparentUntilScrolled
          only on the home route using a route-group layout in the future.
        */}
        <SiteNavbar transparentUntilScrolled />
        <div className="flex flex-1 flex-col">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
