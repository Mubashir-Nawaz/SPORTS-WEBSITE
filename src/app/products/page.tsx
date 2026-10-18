import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { products } from '@/data/products';
import { ProductCatalogView } from '@/components/ProductCatalogView';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Full Product Catalog | Elvantis Global',
  description:
    'Explore the complete B2B wholesale range from Elvantis Global: seamless thermal-bonded match balls, training footballs, high-modulus carbon badminton rackets, and tournament gear.',
};

export default function ProductsPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Breadcrumbs & Header Banner */}
      <section className="w-full bg-surface-container-lowest border-b border-outline-variant py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-mono uppercase text-on-surface-variant mb-4">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary font-semibold">All Products</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Badge variant="emerald" className="mb-3">PRODUCT CATALOG</Badge>
              <h1 className="font-headline font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-primary">
                Wholesale Sports Equipment
              </h1>
              <p className="text-sm sm:text-base text-on-surface-variant mt-3 leading-relaxed">
                Wholesale export supply of match footballs, carbon graphite badminton rackets, and tournament gear for international distributors, clubs, and sports brands.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="primary" size="md">
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Product Catalog with Search & Category Filters */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Suspense fallback={<div className="p-12 text-center font-mono text-sm">Loading catalog...</div>}>
          <ProductCatalogView initialProducts={products} />
        </Suspense>
      </section>

      {/* Direct RFQ Callout Strip */}
      <section className="w-full bg-slate-900 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl flex flex-col gap-2">
            <span className="text-xs font-mono text-emerald-400 uppercase font-bold tracking-widest">
              CUSTOM ORDERS &amp; BRANDING
            </span>
            <h3 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Need custom logos or mixed container orders?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We provide custom logo printing, custom packaging, and flexible order combinations across both football and badminton lines.
            </p>
          </div>

          <Button href="/contact" variant="white" size="lg" className="whitespace-nowrap font-bold">
            Request a Quote →
          </Button>
        </div>
      </section>
    </div>
  );
}
