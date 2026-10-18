import React from 'react';
import { Product } from '@/data/schema';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://elvantis.company';

export const OrganizationJsonLd: React.FC = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Elvantis Global',
    alternateName: 'Elvantis Global Sports',
    url: BASE_URL,
    logo: `${BASE_URL}/images/products/football/speedshell-textured-match-ball.jpg`,
    description:
      'Elvantis Global — B2B manufacturer and exporter of premium match footballs and high-modulus badminton equipment based in Sialkot, Pakistan.',
    email: 'maratabnawaz1486@gmail.com',
    telephone: '+923358020079',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sialkot',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    knowsAbout: [
      'Thermal-Bonded Match Footballs',
      'Competition Soccer Balls',
      'High-Modulus Carbon Graphite Badminton Rackets',
      'Tournament Shuttlecocks',
      'B2B Wholesale Sports Manufacturing',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const WebSiteJsonLd: React.FC = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Elvantis Global',
    url: BASE_URL,
    description:
      'Premium Footballs & Badmintons — B2B Wholesale Export by Elvantis Global.',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const ProductJsonLd: React.FC<{ product: Product }> = ({ product }) => {
  const primaryImg = product.images.find((i) => i.isPrimary) || product.images[0];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: `${BASE_URL}${primaryImg.src}`,
    sku: product.id,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: 'Elvantis Global',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const BreadcrumbJsonLd: React.FC<{
  items: { name: string; url: string }[];
}> = ({ items }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const FAQJsonLd: React.FC<{
  faq: { q: string; a: string }[];
}> = ({ faq }) => {
  if (!faq || faq.length === 0) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
