import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Limo Sweden — Private Chauffeur Service Stockholm",
    template: "%s | Limo Sweden",
  },
  description:
    "Premium private chauffeur service in Stockholm. Luxury fleet including Rolls Royce, Bentley, Mercedes-Maybach. Airport transfers, corporate & VIP transportation.",
  metadataBase: new URL("https://limoswe.se"),
  openGraph: {
    siteName: "Limo Sweden",
    locale: "en_SE",
    type: "website",
    images: [
      {
        url: "https://cdn.sanity.io/images/gyjk8dof/production/e0f4a9edcd40d9dfb822a806295ed746fdf21eab-2500x1523.jpg?w=1200&h=630&fit=crop&auto=format",
        width: 1200,
        height: 630,
        alt: "Limo Sweden — Private Chauffeur Service Stockholm",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://cdn.sanity.io/images/gyjk8dof/production/e0f4a9edcd40d9dfb822a806295ed746fdf21eab-2500x1523.jpg?w=1200&h=630&fit=crop&auto=format"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Limo Sweden",
  url: "https://limoswe.se",
  logo: "https://limoswe.se/limoswelogo.png",
  image: "https://cdn.sanity.io/images/gyjk8dof/production/e0f4a9edcd40d9dfb822a806295ed746fdf21eab-2500x1523.jpg?w=1200&h=630&fit=crop&auto=format",
  telephone: "+46101717117",
  email: "info@limoswe.se",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Stockholm",
    addressRegion: "Stockholm",
    addressCountry: "SE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 59.3293,
    longitude: 18.0686,
  },
  description:
    "Premium private chauffeur service in Stockholm. Luxury fleet including Rolls Royce, Bentley, Mercedes-Maybach. Airport transfers, corporate & VIP transportation.",
  priceRange: "$$$$",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: ["https://www.google.com/maps/search/Limo+Sweden+Stockholm"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-limo-black text-limo-white antialiased">
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
