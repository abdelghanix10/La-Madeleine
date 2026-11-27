import type { Metadata } from "next";
import BackToTop from "@/components/layout/BackToTop";
import { PageHero } from "@/components/ui/PageHero";
import ShopPremium from "@/components/shop/ShopPremium";
import { getShopJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "La Boutique",
  description:
    "Pâtisseries, coffrets, viennoiseries et spécialités de saison. Parcourez la boutique La Madeleine Agadir.",
  alternates: {
    canonical: "/shop",
  },
  keywords: [
    "boutique pâtisserie Agadir",
    "commander viennoiseries Agadir",
    "boulangerie à emporter Tilila",
    "gâteaux La Madeleine Agadir",
  ],
  openGraph: {
    url: "https://lamadeleine.ma/shop",
    title: "La Boutique | La Madeleine Agadir",
    description:
      "Pâtisseries, coffrets, viennoiseries et spécialités. La boutique gourmande d'Agadir.",
    images: [
      {
        url: "/images/background/bg-shop.webp",
        width: 1200,
        height: 630,
        alt: "La Boutique — La Madeleine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "La Boutique | La Madeleine Agadir",
    description:
      "Pâtisseries, coffrets, viennoiseries et spécialités. La boutique gourmande d'Agadir.",
    images: ["/images/background/bg-shop.webp"],
  },
};

export default function ShopPage() {
  return (
    <>
      <main className="relative z-10 bg-ivory lg:mb-[var(--footer-h,60vh)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getShopJsonLd()),
          }}
        />
        <PageHero variant="shop" image="/images/background/bg-shop.webp" />
        <ShopPremium />
      </main>
      <BackToTop />
    </>
  );
}
