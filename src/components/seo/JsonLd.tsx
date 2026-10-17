import React from 'react';
import { Product } from '@/data/schema';

export const OrganizationJsonLd: React.FC = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SportsGoodsStore',
    name: 'B2B Sports Supplier',
    description:
      'Direct B2B exporter and manufacturer of competition match footballs, training balls, and high-modulus carbon badminton rackets.',
    url: 'https://sportswebsite.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sialkot',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    currenciesAccepted: 'USD, EUR, GBP',
    paymentAccepted: 'T/T, L/C',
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
    image: `https://sportswebsite.com${primaryImg.src}`,
    sku: product.id,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: 'OEM / Sports Supplier',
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
      item: `https://sportswebsite.com${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
