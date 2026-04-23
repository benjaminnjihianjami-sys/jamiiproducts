import type { Metadata } from "next";

export const siteConfig = {
  name: "Jamii Products",
  shortName: "Jamii",
  description:
    "Jamii Products creates quality paper goods, practical training programs, and community-driven opportunities in Kenya.",
  url: "https://www.jamiiproducts.co.ke",
  email: "info@jamiiproducts.co.ke",
  phone: "+254748365636",
  alternatePhone: "+254728884303",
  location: "Thika Road opposite Mangu, Nairobi, Kenya",
  ogImage: "/about/Recognized%20for%20local%20impact.jpg",
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

type CreatePageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = siteConfig.ogImage,
  type = "website",
}: CreatePageMetadataInput): Metadata {
  const pageTitle = title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
  const imageUrl = absoluteUrl(image);

  return {
    title: pageTitle,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: "en_KE",
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [imageUrl],
    },
  };
}

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  image: absoluteUrl(siteConfig.ogImage),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Thika Road opposite Mangu",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: "Kenya",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      areaServed: "KE",
      availableLanguage: ["en"],
    },
  ],
};
