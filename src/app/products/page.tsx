import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Full Product Catalog | Football & Badminton Wholesale Equipment',
  description:
    'Explore our complete B2B wholesale range: seamless thermal-bonded match balls, training footballs, high-modulus carbon badminton rackets, and tournament shuttlecocks.',
};

export default function ProductsPage() {
  const footballProducts = products.filter((p) => p.category === 'football');
  const badmintonProducts = products.filter((p) => p.category === 'badminton');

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

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant">
            <div className="max-w-2xl">
              <Badge variant="emerald" className="mb-3">COMMERCIAL CATALOG</Badge>
              <h1 className="font-headline font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-primary">
                Wholesale Equipment Lines
              </h1>
              <p className="text-sm sm:text-base text-on-surface-variant mt-3 leading-relaxed">
                Direct-from-supplier match footballs, carbon graphite badminton rackets, and tournament gear for international distributors, academies, and private label brands.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="primary" size="md">
                Request Volume Quote
              </Button>
            </div>
          </div>

          {/* Category Filter Links */}
          <div className="flex flex-wrap items-center gap-3 pt-6">
            <Link
              href="#football"
              className="px-4 py-2 text-xs font-mono uppercase font-semibold bg-primary text-on-primary rounded"
            >
              Football ({footballProducts.length})
            </Link>
            <Link
              href="#badminton"
              className="px-4 py-2 text-xs font-mono uppercase font-semibold bg-surface-container-low hover:bg-surface-container-high text-primary rounded transition-colors"
            >
              Badminton ({badmintonProducts.length})
            </Link>
          </div>
        </div>
      </section>

      {/* Football Section */}
      <section id="football" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono text-secondary uppercase font-bold tracking-wider mb-1">
              Category 01
            </div>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary">
              Football Equipment
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Thermal-bonded match balls, star-panel models, winter high-vis, and hybrid training balls.
            </p>
          </div>

          <Link href="/football" className="text-sm font-headline font-bold text-primary uppercase hover:underline">
            View Football Category Page →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {footballProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Badminton Section */}
      <section id="badminton" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono text-secondary uppercase font-bold tracking-wider mb-1">
              Category 02
            </div>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary">
              Badminton Equipment
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              High-modulus carbon graphite frames, tournament stringing, and moisture-sealed shuttlecock packs.
            </p>
          </div>

          <Link href="/badminton" className="text-sm font-headline font-bold text-primary uppercase hover:underline">
            View Badminton Category Page →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badmintonProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Direct RFQ Callout Strip */}
      <section className="w-full bg-slate-900 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl flex flex-col gap-2">
            <span className="text-xs font-mono text-emerald-400 uppercase font-bold tracking-widest">
              MIXED CONTAINER &amp; CUSTOM ORDERS
            </span>
            <h3 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Need custom branding or multi-product container allocation?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We coordinate consolidation across football and badminton lines under single CIF or FOB export dockets with clear tiered wholesale pricing.
            </p>
          </div>

          <Button href="/contact" variant="secondary" size="lg" className="whitespace-nowrap">
            Request Commercial Quote →
          </Button>
        </div>
      </section>
    </div>
  );
}
