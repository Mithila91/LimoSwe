import type { Metadata } from "next";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { ArrowLeft } from "lucide-react";
import { client } from "@/sanity/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for Limo Sweden private chauffeur service in Stockholm.",
};

export const revalidate = 60;

const FALLBACK_SECTIONS = [
  {
    heading: "1. Service Inclusions",
    body: "The package comprises transportation plus meet and greet service, 45 minutes of waiting time at the airport, and 15 minutes of waiting time at hotels, addresses, ports, or train stations. Amenities include bottled water and WiFi (subject to availability). Beyond included waiting periods, hourly charges per started hour apply.",
  },
  {
    heading: "2. Billing & Minimum Charge",
    body: "Bookings require a minimum charge of 2 hours or the airport transfer rate. Time calculation starts from Stockholm's inner toll zone and concludes upon the chauffeur's return there.",
  },
  {
    heading: "3. Cancellation & Payment Policy",
    body: "Cancellation terms: 72+ hours before is free; 24–72 hours before incurs a 50% charge; 0–24 hours before incurs a 100% charge. Payment must be confirmed before the service begins via bank transfers, payment links, or Revolut Pay.",
  },
  {
    heading: "4. Chauffeur & Vehicle Standards",
    body: "Chauffeurs arrive punctually in formal attire with clean vehicles. The company monitors flights when numbers are provided but disclaims liability for undisclosed delays or schedule changes.",
  },
  {
    heading: "5. Additional Charges",
    body: "Extra fees apply for waiting time beyond inclusions, additional stops, and potentially for night or holiday surcharges.",
  },
  {
    heading: "6. Liability & Damages",
    body: "Customers bear responsibility for vehicle damages caused by themselves or guests. The company disclaims liability for delays caused by traffic, weather, road closures, or circumstances beyond our control.",
  },
  {
    heading: "7. Prohibited Uses",
    body: "Illegal activities result in 50,000 SEK penalties. Filming, photography, or use of our vehicles for music videos, commercials, or promotional purposes is strictly forbidden without prior written approval — violation incurs 50,000 SEK penalties plus potential legal action. Excessive intoxication or abusive behavior may terminate service without refund.",
  },
  {
    heading: "8. General",
    body: "Services are for transportation only. Disputes follow Swedish law and Swedish courts.",
  },
];

interface TermsDoc {
  title?: string;
  lastUpdated?: string;
  sections?: { heading: string; body: { _type: string; children: { text: string }[] }[] }[];
}

export default async function TermsPage() {
  const doc = await client
    .fetch<TermsDoc>(`*[_type == "termsAndConditions"][0]{ title, lastUpdated, sections }`)
    .catch(() => null);

  const title = doc?.title || "Terms & Conditions";
  const lastUpdated = doc?.lastUpdated;
  const hasSanityContent = doc?.sections && doc.sections.length > 0;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-limo-black pt-28 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-body-small text-limo-muted hover:text-limo-gold transition-colors mb-12"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            Back to Home
          </Link>

          <p className="font-sans text-label text-limo-gold tracking-[0.35em] uppercase mb-4">
            Limo Sweden
          </p>
          <h1 className="font-serif text-display-3 text-limo-white font-light mb-4">
            {title}
          </h1>
          <div className="w-16 h-px bg-limo-gold mb-6" />
          {lastUpdated && (
            <p className="font-sans text-body-small text-limo-muted mb-12">
              Last updated:{" "}
              {new Date(lastUpdated).toLocaleDateString("en-SE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}

          <div className="flex flex-col gap-10">
            {hasSanityContent
              ? doc!.sections!.map((section, i) => (
                  <div key={i} className="border-t border-limo-border pt-8">
                    <h2 className="font-serif text-heading-2 text-limo-white font-light mb-4">
                      {section.heading}
                    </h2>
                    <div className="font-sans text-body-base text-limo-muted leading-relaxed [&>p]:mb-3 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-3 [&>ul>li]:mb-1">
                      <PortableText value={section.body} />
                    </div>
                  </div>
                ))
              : FALLBACK_SECTIONS.map((section, i) => (
                  <div key={i} className="border-t border-limo-border pt-8">
                    <h2 className="font-serif text-heading-2 text-limo-white font-light mb-4">
                      {section.heading}
                    </h2>
                    <p className="font-sans text-body-base text-limo-muted leading-relaxed">
                      {section.body}
                    </p>
                  </div>
                ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
