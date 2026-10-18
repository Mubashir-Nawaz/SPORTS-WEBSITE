import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, getProductsByCategory } from '@/data/products';
import { ProductDetailView } from '@/components/ProductDetailView';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const footballs = getProductsByCategory('football');
  return footballs.map((ball) => ({
    slug: ball.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug('football', slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: {
      canonical: `/football/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      images: product.images[0]?.src ? [product.images[0].src] : [],
    },
  };
}

export default async function FootballProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug('football', slug);

  if (!product) {
    notFound();
  }

  const related = getProductsByCategory('football')
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return <ProductDetailView product={product} relatedProducts={related} />;
}
