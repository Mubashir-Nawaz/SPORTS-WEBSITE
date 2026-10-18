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
  const badmintonProducts = getProductsByCategory('badminton');
  return badmintonProducts.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug('badminton', slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: {
      canonical: `/badminton/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      images: product.images[0]?.src ? [product.images[0].src] : [],
    },
  };
}

export default async function BadmintonProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug('badminton', slug);

  if (!product) {
    notFound();
  }

  const related = getProductsByCategory('badminton')
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return <ProductDetailView product={product} relatedProducts={related} />;
}
