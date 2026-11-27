import type { Metadata } from "next";
import BackToTop from "@/components/layout/BackToTop";
import { PageHero } from "@/components/ui/PageHero";
import FaqPremium from "@/components/faq/FaqPremium";
import { getFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description:
    "Commande, menu, livraison, nos cafés, produits, paiement — toutes les réponses sur La Madeleine Agadir.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    url: "https://lamadeleine.ma/faq",
    title: "Questions fréquentes | La Madeleine Agadir",
    description: "Commande, menu, livraison, cafés, produits, paiement.",
    images: [
      {
        url: "/images/background/bg-pastries.webp",
        width: 1200,
        height: 630,
        alt: "FAQ — La Madeleine Agadir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Questions fréquentes | La Madeleine Agadir",
    description: "Commande, menu, livraison, cafés, produits, paiement.",
    images: ["/images/background/bg-pastries.webp"],
  },
};

export default function FAQPage() {
  return (
    <>
      <main className="relative z-10 bg-ivory lg:mb-[var(--footer-h,60vh)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getFaqJsonLd()),
          }}
        />
        <PageHero variant="faq" />
        <FaqPremium />
      </main>
      <BackToTop />
    </>
  );
}
