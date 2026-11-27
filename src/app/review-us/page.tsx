import type { Metadata } from "next";
import BackToTop from "@/components/layout/BackToTop";
import { PageHero } from "@/components/ui/PageHero";
import GoogleReviewCta from "@/components/review-us/GoogleReviewCta";
import ReviewForm from "@/components/ReviewForm";
import { getReviewJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Avis clients",
  description:
    "Votre avis compte : laissez-nous un avis sur Google ou partagez vos remarques avec l'équipe de La Madeleine Agadir.",
  alternates: {
    canonical: "/review-us",
  },
  openGraph: {
    url: "https://lamadeleine.ma/review-us",
    title: "Avis clients | La Madeleine Agadir",
    description:
      "Un avis sur Google ou quelques mots via notre formulaire — chaque retour nous aide à mieux vous servir.",
    images: [
      {
        url: "/images/background/bg-pastries.webp",
        width: 1200,
        height: 630,
        alt: "Avis clients — La Madeleine Agadir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avis clients | La Madeleine Agadir",
    description:
      "Un avis sur Google ou quelques mots via notre formulaire — chaque retour nous aide à mieux vous servir.",
    images: ["/images/background/bg-pastries.webp"],
  },
};

export default function ReviewUsPage() {
  return (
    <>
      <main className="relative z-10 bg-ivory lg:mb-[var(--footer-h,60vh)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getReviewJsonLd()),
          }}
        />
        <PageHero variant="review" />
        <GoogleReviewCta />
        <ReviewForm />
      </main>
      <BackToTop />
    </>
  );
}
