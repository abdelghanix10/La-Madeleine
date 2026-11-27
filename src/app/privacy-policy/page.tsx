import type { Metadata } from "next";
import BackToTop from "@/components/layout/BackToTop";
import PrivacyPolicyHero from "@/components/privacy-policy/PrivacyPolicyHero";
import PrivacyPolicyContent from "@/components/privacy-policy/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment La Madeleine Agadir collecte, utilise et protège vos données personnelles. Simple et transparent.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    url: "https://lamadeleine.ma/privacy-policy",
    title: "Politique de confidentialité | La Madeleine Agadir",
    description:
      "Comment La Madeleine Agadir collecte, utilise et protège vos données personnelles.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="relative z-10 bg-ivory lg:mb-[var(--footer-h,60vh)]">
        <PrivacyPolicyHero />
        <PrivacyPolicyContent />
      </main>
      <BackToTop />
    </>
  );
}
