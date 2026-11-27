import { siteConfig, menuItems, shopProducts } from "@/lib/data-fr";

export const SITE_URL = "https://lamadeleine.ma";

export const GEO = {
  latitude: 30.402065,
  longitude: -9.528229,
  regionCode: "MA-09",
  prefectureCode: "MA-AGD",
  placename: "Tilila, Agadir, Souss-Massa, Morocco",
  plusCode: "9FXJ+WRH",
};

const BAKERY_ID = `${SITE_URL}/#bakery`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function getGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "La Madeleine Agadir",
        description: siteConfig.description,
        inLanguage: ["fr-MA", "en", "ar-MA"],
        publisher: { "@id": BAKERY_ID },
      },
      {
        "@type": ["Bakery", "CafeOrCoffeeShop"],
        "@id": BAKERY_ID,
        name: "La Madeleine Agadir",
        alternateName: [
          "LaMadeleine Agadir",
          "Café & Pâtisserie La Madeleine",
          "لامادلين أكادير",
        ],
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo.webp`,
        image: [
          `${SITE_URL}/images/background/bg-pastries.webp`,
          `${SITE_URL}/images/background/bg-bread.webp`,
          `${SITE_URL}/images/background/bg-coffee.webp`,
        ],
        description: siteConfig.description,
        foundingDate: String(siteConfig.science),
        telephone: "+212-528-26-43-44",
        email: siteConfig.email,
        priceRange: "$",
        currenciesAccepted: "MAD",
        paymentAccepted: "Cash",
        servesCuisine: [
          "French Pastry",
          "Viennoiserie",
          "Moroccan Bakery",
          "Specialty Coffee",
          "Moroccan Breakfast",
        ],
        hasMenu: `${SITE_URL}/menu`,
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.facebook,
          siteConfig.mapLink,
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Av. Al Oulfa, Tilila",
          addressLocality: "Agadir",
          addressRegion: "Souss-Massa",
          postalCode: "80000",
          addressCountry: "MA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: GEO.latitude,
          longitude: GEO.longitude,
        },
        hasMap: siteConfig.mapLink,
        areaServed: [
          { "@type": "Place", name: "Tilila, Agadir" },
          { "@type": "City", name: "Agadir" },
          { "@type": "AdministrativeArea", name: "Souss-Massa" },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "06:00",
          closes: "22:00",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.2",
          bestRating: "5",
          ratingCount: "80",
        },
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Terrace",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Takeaway",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Dine-in",
            value: true,
          },
        ],
        knowsAbout: [
          "French Viennoiserie",
          "Artisan Sourdough & Moroccan Bread",
          "Specialty Coffee",
          "Moroccan Breakfast",
          "Amlou & Argan Oil",
          "Custom Event Cakes in Agadir",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+212-528-26-43-44",
          email: siteConfig.email,
          contactType: "customer service",
          areaServed: "MA",
          availableLanguage: ["French", "Arabic", "English"],
        },
      },
    ],
  };
}

export function getHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "La Madeleine Agadir — Le goût du fait maison",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BAKERY_ID },
        inLanguage: "fr-MA",
      },
      breadcrumb([{ name: "Accueil", path: "/" }]),
    ],
  };
}

export function getMenuJsonLd() {
  const byCategory = new Map<string, typeof menuItems>();
  for (const item of menuItems) {
    const group = byCategory.get(item.category);
    if (group) group.push(item);
    else byCategory.set(item.category, [item]);
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Menu",
        "@id": `${SITE_URL}/menu#menu`,
        name: "Carte La Madeleine Agadir",
        url: `${SITE_URL}/menu`,
        inLanguage: "fr-MA",
        mainEntityOfPage: `${SITE_URL}/menu`,
        hasMenuSection: Array.from(byCategory.entries()).map(([cat, items]) => ({
          "@type": "MenuSection",
          name: cat,
          hasMenuItem: items.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: item.description,
            image: `${SITE_URL}${item.image}`,
            offers: {
              "@type": "Offer",
              price: item.price.toFixed(2),
              priceCurrency: "MAD",
              availability: "https://schema.org/InStock",
            },
          })),
        })),
      },
      breadcrumb([
        { name: "Accueil", path: "/" },
        { name: "Notre menu", path: "/menu" },
      ]),
    ],
  };
}

export function getShopJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/shop#collection`,
        url: `${SITE_URL}/shop`,
        name: "La Boutique — La Madeleine Agadir",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BAKERY_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: shopProducts.length,
          itemListElement: shopProducts.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Product",
              name: p.name,
              description: p.description,
              category: p.category,
              image: `${SITE_URL}${p.image}`,
              brand: { "@type": "Brand", name: "La Madeleine Agadir" },
              offers: {
                "@type": "Offer",
                url: `${SITE_URL}/shop`,
                price: p.price.toFixed(2),
                priceCurrency: "MAD",
                availability: p.inStock
                  ? "https://schema.org/InStock"
                  : "https://schema.org/OutOfStock",
              },
            },
          })),
        },
      },
      breadcrumb([
        { name: "Accueil", path: "/" },
        { name: "La Boutique", path: "/shop" },
      ]),
    ],
  };
}

export function getAboutJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#about`,
        url: `${SITE_URL}/about`,
        name: "Notre histoire — La Madeleine Agadir",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": BAKERY_ID },
      },
      breadcrumb([
        { name: "Accueil", path: "/" },
        { name: "Notre histoire", path: "/about" },
      ]),
    ],
  };
}

export function getContactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#contact`,
        url: `${SITE_URL}/contact`,
        name: "Contact — La Madeleine Agadir",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": BAKERY_ID },
      },
      breadcrumb([
        { name: "Accueil", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };
}

const FAQ_ENTRIES: [string, string][] = [
  [
    "Comment passer une commande ?",
    "Appelez-nous ou passez directement à Tilila. Pour les grandes pièces comme les mariages et événements, contactez-nous au moins une semaine à l'avance via la page Contact.",
  ],
  [
    "Faites-vous des gâteaux sur mesure ?",
    "Oui : anniversaires, mariages et événements d'entreprise. Envoyez-nous votre idée, le nombre de parts, les parfums et la date pour recevoir un devis sous 24h.",
  ],
  [
    "Que proposez-vous le matin ?",
    "Des petits-déjeuners marocains et continentaux : hssoua, omelettes, msemmen, harcha, amlou, jus d'orange pressé et café. Servis de 6h à 12h, 7j/7.",
  ],
  [
    "Avez-vous des options végétariennes ?",
    "Oui, une grande partie de la carte : omelettes, salades de fruits, jus frais, harcha, msemmen, amlou, fromages et la plupart des viennoiseries.",
  ],
  [
    "Livrez-vous à Agadir ?",
    "Pour le moment, le retrait sur place est privilégié pour garantir la fraîcheur. Appelez-nous : nous préparons votre commande à l'avance pour un retrait express.",
  ],
  [
    "Proposez-vous le traiteur événementiel ?",
    "Avec plaisir : mariages, séminaires et fêtes privées. Formules sur mesure, mini-viennoiseries et pièces cocktail, avec devis sous 24h.",
  ],
  [
    "Où vous trouver ?",
    "Av. Al Oulfa, Tilila, Agadir 80000. Ouvert du lundi au dimanche, de 6h à 22h.",
  ],
  [
    "Y a-t-il une terrasse ? Peut-on travailler sur place ?",
    "Oui : une terrasse ensoleillée et une salle calme, parfaites pour travailler, bouquiner ou bruncher en famille.",
  ],
  [
    "Tout est-il fait maison ?",
    "Oui, à 100% : pâtes feuilletées, pains, crêpes et jus pressés minute. Rien d'industriel, jamais.",
  ],
  [
    "Proposez-vous des produits sans gluten ou sans lactose ?",
    "Certaines créations, comme les salades de fruits, les jus et l'amlou, conviennent naturellement. Demandez-nous en boutique : nous vous guidons selon vos intolérances.",
  ],
  [
    "Quels moyens de paiement acceptez-vous ?",
    "Espèces sur place. Pour les grosses commandes événementielles, un acompte est parfois possible : discutons-en directement.",
  ],
  [
    "Puis-je réserver une table ?",
    "Aucune réservation obligatoire : passez quand vous voulez. Pour les groupes de 8 personnes ou plus, un petit appel nous aide à vous garder la meilleure table.",
  ],
];

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/faq#faq`,
        url: `${SITE_URL}/faq`,
        mainEntity: FAQ_ENTRIES.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      breadcrumb([
        { name: "Accueil", path: "/" },
        { name: "FAQ", path: "/faq" },
      ]),
    ],
  };
}

export function getReviewJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/review-us#review`,
        url: `${SITE_URL}/review-us`,
        name: "Avis clients — La Madeleine Agadir",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BAKERY_ID },
      },
      breadcrumb([
        { name: "Accueil", path: "/" },
        { name: "Avis clients", path: "/review-us" },
      ]),
    ],
  };
}
