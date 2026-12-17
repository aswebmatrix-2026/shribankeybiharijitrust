import type { Metadata } from "next";
import { Cinzel, Playfair_Display, Noto_Serif_Devanagari, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TRUST } from "@/lib/config";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const devanagari = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["400", "700"], variable: "--font-deva" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  metadataBase: new URL(TRUST.url),
  title: { default: "Shri Bankey Bihari Trust | Divine Devotion. Timeless Service.", template: "%s | Shri Bankey Bihari Trust" },
  description: "Shri Bankey Bihari Trust, Vrindavan ki seva parampara: annadan, shiksha, chikitsa aur samajik kalyan.",
  keywords: ["Shri Bankey Bihari Trust", "Vrindavan trust", "annadan seva", "donation in vrindavan", "food donation in vrindavan", "charity in vrindavan"],
  openGraph: {
    title: "Shri Bankey Bihari Trust",
    description: "Divine Devotion. Timeless Service.",
    url: TRUST.url,
    siteName: TRUST.name,
    images: ["/og-home.jpg"],
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  other: { "geo.region": TRUST.regionCode, "geo.placename": TRUST.city },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: TRUST.name,
  alternateName: TRUST.hindiName,
  url: TRUST.url,
  email: TRUST.email,
  telephone: TRUST.phone,
  address: { "@type": "PostalAddress", addressLocality: TRUST.city, addressRegion: TRUST.region, addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cinzel.variable} ${playfair.variable} ${devanagari.variable} ${poppins.variable}`}>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
