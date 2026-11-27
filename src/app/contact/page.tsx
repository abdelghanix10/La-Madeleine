import type { Metadata } from "next";
import BackToTop from "@/components/layout/BackToTop";
import { PageHero } from "@/components/ui/PageHero";
import ContactPremium from "@/components/contact/ContactPremium";
import { getContactJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Parlons-nous. Téléphone, email, adresse et horaires — contactez La Madeleine Agadir, réponse sous 24h.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "https://lamadeleine.ma/contact",
    title: "Contact | La Madeleine Agadir",
    description: "Parlons-nous. Tilila, Agadir — 6h00 à 22h00, 7j/7.",
    images: [
      {
        url: "/images/background/bg-contact.webp",
        width: 1200,
        height: 630,
        alt: "Contact — La Madeleine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | La Madeleine Agadir",
    description: "Parlons-nous. Tilila, Agadir — 6h00 à 22h00, 7j/7.",
    images: ["/images/background/bg-contact.webp"],
  },
};

export default function ContactPage() {
  return (
    <>
      <main className="relative z-10 bg-ivory lg:mb-[var(--footer-h,60vh)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getContactJsonLd()),
          }}
        />
        <PageHero
          variant="contact"
          image="/images/background/bg-contact.webp"
        />
        <ContactPremium />
      </main>
      <BackToTop />
    </>
  );
}
