import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';
import { ProductCard } from '@/components/ProductCard';
import { products, getFeaturedProducts } from '@/data/products';

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Shell verification hero */}
      <section className="w-full bg-slate-900 text-white py-16 lg:py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start gap-6">
          <Badge variant="emerald">DIRECT FACTORY WHOLESALE</Badge>
          <h1 className="font-headline font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight max-w-4xl leading-tight">
            Football &amp; Badminton Equipment for Global Wholesale Buyers
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Match and training footballs, high-modulus carbon badminton rackets, and tournament shuttlecocks supplied directly to international distributors, clubs, and sports brands.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/contact" variant="primary" size="lg" className="bg-white text-black hover:bg-slate-100">
              Request a Quote →
            </Button>
            <Button href="/products" variant="outline" size="lg" className="bg-transparent text-white border-slate-700 hover:bg-slate-800">
              View Products
            </Button>
          </div>

          <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
            <span>• MOQ: <Placeholder label="CONFIRM MOQ" /></span>
            <span>• Incoterms: FOB, CIF, DDP</span>
            <span>• Pre-shipment Inspection Friendly</span>
          </div>
        </div>
      </section>

      {/* Quick category check */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-secondary uppercase font-semibold">Category 01</span>
              <h2 className="font-headline font-bold text-2xl uppercase text-primary mt-1">Football Equipment</h2>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                Thermal-bonded match balls, hand-stitched training balls, and futsal low-bounce balls.
              </p>
            </div>
            <Link href="/football" className="text-sm font-headline font-semibold text-primary uppercase hover:underline">
              Browse Football Equipment →
            </Link>
          </div>

          <div className="p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-secondary uppercase font-semibold">Category 02</span>
              <h2 className="font-headline font-bold text-2xl uppercase text-primary mt-1">Badminton Equipment</h2>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                High-modulus carbon graphite rackets, tournament shuttlecocks, and court accessories.
              </p>
            </div>
            <Link href="/badminton" className="text-sm font-headline font-semibold text-primary uppercase hover:underline">
              Browse Badminton Equipment →
            </Link>
          </div>
        </div>

        {/* Featured Products Grid */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
            <h2 className="font-headline font-bold text-xl uppercase tracking-tight text-primary">
              Featured Wholesale Equipment
            </h2>
            <Link href="/products" className="text-sm font-headline font-semibold text-primary hover:underline">
              View All ({products.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {getFeaturedProducts(4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
