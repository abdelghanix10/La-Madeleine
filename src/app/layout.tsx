import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Great_Vibes } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import dynamic from "next/dynamic";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/providers/LanguageProvider";
import { NavbarVisibilityProvider } from "@/providers/NavbarVisibilityProvider";
import TransitionProvider from "@/providers/TransitionProvider";
import { GEO, getGlobalJsonLd } from "@/lib/seo";

const CookieConsent = dynamic(
  () => import("@/components/layout/CookieConsent"),
);

const sfProAR = localFont({
  src: "../../public/fonts/SFProAR_semibold.ttf",
  variable: "--font-sf-arabic",
  display: "swap",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+0870-089F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+10E60-10E7E, U+1EE00-1EEFF",
    },
  ],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://lamadeleine.ma",
  ),
  applicationName: "La Madeleine Agadir",
  category: "Food & Beverage",
  creator: "La Madeleine Agadir",
  publisher: "La Madeleine Agadir",
  title: {
    default: "La Madeleine Agadir — Pâtisserie, Boulangerie & Café depuis 2018",
    template: "%s | La Madeleine Agadir",
  },
  description:
    "Depuis 2018, La Madeleine célèbre la pâtisserie, le café et les saveurs qui rassemblent. Viennoiseries, pâtisseries, café de spécialité à Agadir.",
  keywords: [
    "La Madeleine Agadir",
    "pâtisserie Agadir",
    "boulangerie Agadir",
    "café Agadir",
    "viennoiserie",
    "croissant Agadir",
    "salon de thé Agadir",
    "Tilila",
    "boulangerie Tilila Agadir",
    "petit déjeuner Agadir",
    "pâtisserie franco-marocaine Agadir",
    "café Souss-Massa",
  ],
  authors: [{ name: "La Madeleine Agadir" }],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: ["en_US", "ar_MA"],
    url: "https://lamadeleine.ma",
    siteName: "La Madeleine Agadir",
    title: "La Madeleine Agadir — Le goût du fait maison",
    description:
      "Depuis 2018, La Madeleine célèbre la pâtisserie, le café et les saveurs qui rassemblent.",
    images: [
      {
        url: "/images/background/bg-pastries.webp",
        width: 1200,
        height: 630,
        alt: "La Madeleine Agadir — Pâtisserie artisanale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "La Madeleine Agadir — Le goût du fait maison",
    description:
      "Pâtisserie, boulangerie et café à Agadir depuis 2018. Le goût du fait maison.",
    images: ["/images/background/bg-pastries.webp"],
  },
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
  other: {
    "geo.region": GEO.regionCode,
    "geo.placename": GEO.placename,
    "geo.position": `${GEO.latitude};${GEO.longitude}`,
    ICBM: `${GEO.latitude}, ${GEO.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${inter.variable} ${greatVibes.variable} ${sfProAR.variable}`}
    >
      <head />
      <body className="min-h-screen bg-background text-text font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getGlobalJsonLd()),
          }}
        />
        <Script
          id="lang-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var savedLang = localStorage.getItem('lamadeleine_lang');
                if (savedLang === 'ar') {
                  document.documentElement.lang = 'ar';
                  document.documentElement.dir = 'rtl';
                  document.documentElement.classList.add('lang-ar');
                }
              } catch (e) {}
            `,
          }}
        />
        <LanguageProvider>
          <NavbarVisibilityProvider>
            <SmoothScroll>
              <TransitionProvider>
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-dark focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-cream"
                >
                  Aller au contenu
                </a>
                <Navbar />
                {children}
                <Footer />
                <CookieConsent />
              </TransitionProvider>
            </SmoothScroll>
          </NavbarVisibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
