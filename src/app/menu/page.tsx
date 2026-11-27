import type { Metadata } from "next";
import BackToTop from "@/components/layout/BackToTop";
import { PageHero } from "@/components/ui/PageHero";
import MenuPremium from "@/components/menu/MenuPremium";
import { getMenuJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Notre menu",
  description:
    "Des créations préparées chaque jour avec passion. Viennoiseries, pâtisseries, salé, café, boissons et jus frais — La Madeleine Agadir.",
  alternates: {
    canonical: "/menu",
  },
  keywords: [
    "menu La Madeleine Agadir",
    "petit déjeuner Tilila Agadir",
    "carte pâtisserie Agadir",
    "café et jus frais Agadir",
  ],
  openGraph: {
    url: "https://lamadeleine.ma/menu",
    title: "Notre menu | La Madeleine Agadir",
    description:
      "Des créations préparées chaque jour avec passion. Viennoiseries, pâtisseries, café et jus frais.",
    images: [
      {
        url: "/images/background/bg-menu.webp",
        width: 1200,
        height: 630,
        alt: "Notre menu — La Madeleine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notre menu | La Madeleine Agadir",
    description:
      "Des créations préparées chaque jour avec passion. Viennoiseries, pâtisseries, café et jus frais.",
    images: ["/images/background/bg-menu.webp"],
  },
};

export default function MenuPage() {
  return (
    <>
      <main className="relative z-10 bg-ivory lg:mb-[var(--footer-h,60vh)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getMenuJsonLd()),
          }}
        />
        <PageHero
          variant="menu"
          image="/images/background/bg-menu.webp"
          secondaryImage="/images/shop/croissant.webp"
        />
        <MenuPremium />
      </main>
      <BackToTop />
    </>
  );
}
