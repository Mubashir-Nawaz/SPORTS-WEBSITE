import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Badminton Equipment Wholesale | Elvantis Global',
  description:
    'High-modulus carbon graphite badminton rackets, tournament racket series, and protective bags from Elvantis Global. Direct export from Sialkot, Pakistan.',
};

export default function BadmintonCategoryPage() {
  const badmintonGear = getProductsByCategory('badminton');

  return (
    <div className="w-full flex flex-col">
      {/* Category Hero / Header */}
      <section className="w-full bg-slate-950 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <span>/</span>
            <span className="text-white font-semibold">Badminton Equipment</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="emerald">CATEGORY 02</Badge>
                <span className="text-xs font-mono text-slate-400">SIALKOT EXPORT</span>
              </div>
              <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
                Badminton Equipment
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
                Wholesale export supply of high-modulus carbon graphite badminton rackets and padded carry covers for clubs, academies, and sporting retailers.
              </p>
            </div>

            <Button href="/contact?category=badminton" variant="white" size="md" className="font-bold shrink-0">
              Request Badminton Quote
            </Button>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-800 text-xs font-mono text-slate-300">
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Frame Material</span>
              <span className="text-white font-bold text-sm">Carbon Graphite &amp; Alloy</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">MOQ</span>
              <span className="text-secondary font-bold text-sm">2 Units</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Weight Classes</span>
              <span className="text-white font-bold text-sm">3U &amp; 4U</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Customization</span>
              <span className="text-white font-bold text-sm">Decals, Grips &amp; Covers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Product Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant mb-8">
          <div>
            <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
              LINEUP
            </span>
            <h2 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary mt-0.5">
              Available Badminton Models ({badmintonGear.length})
            </h2>
          </div>
          <Link
            href="/custom-orders"
            className="text-xs font-mono font-bold text-primary hover:text-secondary uppercase transition-colors"
          >
            Custom OEM Specs →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badmintonGear.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Cross-Link Strip */}
      <section className="w-full bg-surface-container-lowest border-t border-outline-variant py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Also Sourcing Football Equipment?
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
              Explore our seamless match footballs and hybrid training balls for combined shipments.
            </p>
          </div>

          <Button href="/football" variant="outline" size="md">
            View Football Equipment →
          </Button>
        </div>
      </section>
    </div>
  );
}
