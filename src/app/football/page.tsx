import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Football Equipment Wholesale | Elvantis Global',
  description:
    'Wholesale supply of thermal-bonded match footballs, star-panel competition balls, winter high-vis footballs, and hybrid training equipment from Elvantis Global.',
};

export default function FootballCategoryPage() {
  const footballs = getProductsByCategory('football');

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
            <span className="text-white font-semibold">Football Equipment</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="emerald">CATEGORY 01</Badge>
                <span className="text-xs font-mono text-slate-400">SIALKOT EXPORT</span>
              </div>
              <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
                Football Equipment
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
                Wholesale export supply of seamless thermal-bonded match balls, star-panel tournament balls, and hybrid training equipment.
              </p>
            </div>

            <Button href="/contact?category=football" variant="white" size="md" className="font-bold shrink-0">
              Request Football Quote
            </Button>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-800 text-xs font-mono text-slate-300">
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Seam Tech</span>
              <span className="text-white font-bold text-sm">Thermal &amp; Hybrid</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">MOQ</span>
              <span className="text-secondary font-bold text-sm">2 Units</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Sizes</span>
              <span className="text-white font-bold text-sm">Size 5 &amp; Size 4</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Customization</span>
              <span className="text-white font-bold text-sm">Silk Screen / Pantone</span>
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
              Available Football Models ({footballs.length})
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
          {footballs.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Cross-Link Strip */}
      <section className="w-full bg-surface-container-lowest border-t border-outline-variant py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Also Sourcing Badminton Gear?
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
              Combine football and badminton equipment in a single consolidated export shipment.
            </p>
          </div>

          <Button href="/badminton" variant="outline" size="md">
            View Badminton Equipment →
          </Button>
        </div>
      </section>
    </div>
  );
}
