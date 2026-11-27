import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HomeHero from "@/components/home/HomeHero";
import HomeIntro from "@/components/home/HomeIntro";

const BackToTop = dynamic(() => import("@/components/layout/BackToTop"));
const HomeSpecialties = dynamic(() => import("@/components/home/HomeSpecialties"));
const CoffeeMenuPreview = dynamic(() => import("@/components/home/CoffeeMenuPreview"));
const HomeSignatures = dynamic(() => import("@/components/home/HomeSignatures"));
const HomeStats = dynamic(() => import("@/components/home/HomeStats"));
const HomeStoryPreview = dynamic(() => import("@/components/home/HomeStory"));
const BakeryStory = dynamic(() => import("@/components/home/BakeryStory"));
const ShowcaseBanner = dynamic(() => import("@/components/home/ShowcaseBanner"));
const Locations = dynamic(() => import("@/components/home/Locations"));
const HomeTestimonials = dynamic(() => import("@/components/home/Testimonials"));
const InstagramGallery = dynamic(() => import("@/components/home/InstagramGallery"));
const FinalCTA = dynamic(() => import("@/components/home/FinalCTA"));
import { getHomeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Accueil — Le goût du fait maison",
  description:
    "Depuis 2018, La Madeleine célèbre la pâtisserie, le café et les saveurs qui rassemblent. Viennoiseries, pâtisseries et café de spécialité à Agadir.",
  alternates: {
    canonical: "https://lamadeleine.ma",
  },
  openGraph: {
    url: "https://lamadeleine.ma",
    title: "La Madeleine Agadir — Le goût du fait maison",
    description:
      "Depuis 2018, La Madeleine célèbre la pâtisserie, le café et les saveurs qui rassemblent.",
    images: [
      {
        url: "/images/background/bg-pastries.webp",
        width: 1200,
        height: 630,
        alt: "La Madeleine Agadir",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <main
        id="main-content"
        className="relative z-10 bg-ivory lg:mb-[var(--footer-h,60vh)]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getHomeJsonLd()),
          }}
        />
        <HomeHero />
        <HomeIntro />
        <HomeSpecialties />
        <CoffeeMenuPreview />
        <HomeSignatures />
        <HomeStats />
        <HomeStoryPreview />
        <BakeryStory />
        <ShowcaseBanner />
        <Locations />
        <HomeTestimonials />
        <InstagramGallery />
        <FinalCTA />
      </main>
      <BackToTop />
    </>
  );
}
