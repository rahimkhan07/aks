import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import CookieConsent from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://techbiomatic.ae"),
  title: {
    default: "Techbiomatic Middle East L.L.C-FZ | Dubai Technology & Engineering Company",
    template: "%s | Techbiomatic Middle East",
  },
  description:
    "Techbiomatic Middle East L.L.C-FZ is a premier Dubai-based technology and engineering company delivering AI automation, IT solutions, cloud services, and enterprise digital transformation across the UAE and Middle East.",
  keywords: [
    "Dubai technology company",
    "UAE engineering company",
    "smart business solutions Dubai",
    "enterprise IT UAE",
    "digital transformation Dubai",
    "AI automation UAE",
    "cloud services Dubai",
    "cybersecurity UAE",
    "engineering consultancy Dubai",
    "smart infrastructure UAE",
    "Techbiomatic Middle East",
  ],
  authors: [{ name: "Techbiomatic Middle East L.L.C-FZ" }],
  creator: "Techbiomatic Middle East L.L.C-FZ",
  publisher: "Techbiomatic Middle East L.L.C-FZ",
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
    locale: "en_AE",
    url: "https://techbiomatic.ae",
    siteName: "Techbiomatic Middle East L.L.C-FZ",
    title: "Techbiomatic Middle East | Engineering Intelligent Business Solutions",
    description:
      "Premier Dubai technology & engineering company. AI automation, IT solutions, cloud services, and enterprise digital transformation across UAE and Middle East.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Techbiomatic Middle East L.L.C-FZ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Techbiomatic Middle East | Engineering Intelligent Business Solutions",
    description:
      "Premier Dubai technology & engineering company delivering AI, IT, cloud, and enterprise solutions.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://techbiomatic.ae",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Techbiomatic Middle East L.L.C-FZ",
              url: "https://techbiomatic.ae",
              logo: "https://techbiomatic.ae/logo.png",
              description:
                "Premier Dubai-based technology and engineering company delivering AI automation, IT solutions, cloud services, and enterprise digital transformation.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "6th floor, Meydan Grandstand, Meydan Road, Nad Al Sheba",
                addressLocality: "Dubai",
                addressCountry: "AE",
              },
              telephone: "+971526955656",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+971526955656",
                contactType: "customer service",
                availableLanguage: ["English", "Arabic"],
              },
              sameAs: [
                "https://linkedin.com/company/techbiomatic",
                "https://twitter.com/techbiomatic",
              ],
            }),
          }}
        />
      </head>
      <body className="bg-[#0A0E1A] text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
        <CookieConsent />
      </body>
    </html>
  );
}
