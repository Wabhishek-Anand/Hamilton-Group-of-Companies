import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  schemaData?: object;
}

export function SEO({
  title,
  description,
  keywords = "Hamilton Group, Hamilton Group Ranchi, interior design, real estate, construction, hospitality, Hamilton Interiors, luxury design, property management, building contractors Jharkhand",
  ogType = "website",
  ogImage = "https://hamiltongroup.in/public/images/og-image.jpg",
  ogImageAlt = "Hamilton Group – Interior Design, Real Estate & Construction in Ranchi",
  schemaData,
}: SEOProps) {
  const location = useLocation();
  const siteUrl = "https://hamiltongroup.in";
  const currentPath = location.pathname === "/" ? "" : location.pathname;
  const fullCanonicalUrl = `${siteUrl}${currentPath}`;
  const fullTitle = `${title} | Hamilton Group`;

  return (
    <Helmet>
      {/* Viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={fullCanonicalUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content="Hamilton Group" />

      {/* Twitter Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content="Hamilton Group" />
      <meta name="theme-color" content="#000000" />

      {/* Favicon and Manifest */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="manifest" href="/manifest.json" />

      {/* hreflang */}
      <link rel="alternate" href={fullCanonicalUrl} hrefLang="en-IN" />

      {/* Structured Data (Fixed version using dangerouslySetInnerHTML) */}
      {schemaData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      )}
    </Helmet>
  );
}

// Organization Schema
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Hamilton Group",
  url: "https://hamiltongroup.in",
  logo: "https://hamiltongroup.in/public/images/logo.png",
  description:
    "Hamilton Group is a multidisciplinary company based in Ranchi, offering premium services in Interior Design, Real Estate, Construction, and Hospitality across India.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor Samundra Complex, Circular Road, Ranchi",
    addressLocality: "Ranchi",
    addressRegion: "Jharkhand",
    postalCode: "834001",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9631089486",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.facebook.com/hamiltongroupindia",
    "https://www.linkedin.com/company/hamiltongroupindia",
    "https://www.instagram.com/hamiltongroup.in",
  ],
};

// Local Business Schema
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Hamilton Group",
  image: "https://hamiltongroup.in/public/images/logo.png",
  "@id": "https://hamiltongroup.in",
  url: "https://hamiltongroup.in",
  telephone: "+91-9631089486",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor Samundra Complex, Circular Road, Ranchi",
    addressLocality: "Ranchi",
    addressRegion: "Jharkhand",
    postalCode: "834001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.3441,
    longitude: 85.3096,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:00",
    closes: "19:00",
  },
  hasMap: "https://goo.gl/maps/yourgooglemaplink",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "120",
  },
  sameAs: [
    "https://www.facebook.com/Hamilton-Consultancy-Services",
    "https://www.instagram.com/hamilton_consultancy__services/",
  ],
};

// Service Schema Generator
export function createServiceSchema(serviceName: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: serviceName,
    provider: {
      "@type": "Organization",
      name: "Hamilton Group",
      url: "https://hamiltongroup.in",
    },
    description,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "India",
    },
  };
}

// Breadcrumb Schema Generator
export function createBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
