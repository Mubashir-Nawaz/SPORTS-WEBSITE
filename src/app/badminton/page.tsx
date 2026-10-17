import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = {
  title: 'Badminton Equipment Wholesale | Carbon Rackets & Shuttlecocks Supplier',
  description:
    'Direct B2B supply of high-modulus carbon graphite badminton rackets, tournament feather & nylon shuttlecock packs, and club gear for distributors, academies, and sporting retailers.',
};

export default function BadmintonCategoryPage() {
  const badmintonProducts = getProductsByCategory('badminton');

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
                <Badge variant="emerald">MANUFACTURING LINE</Badge>
                <span className="text-xs font-mono text-slate-400">CARBON COMPOSITE HARDWARE</span>
              </div>
              <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
                Badminton Equipment
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                High-modulus carbon graphite frames, precision-calibrated tournament shuttlecock tubes, and institutional club equipment engineered for international wholesale distribution.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact?category=badminton" variant="secondary" size="md">
                Request Badminton Quote
              </Button>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-800 text-xs font-mono text-slate-300">
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Frame Materials</span>
              <span className="text-white font-bold text-sm">Carbon Graphite &amp; Alloy</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">MOQ Guidance</span>
              <span className="text-white font-bold text-sm"><Placeholder label="CONFIRM MOQ" /></span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">String Tension</span>
              <span className="text-white font-bold text-sm">Up to 30 lbs Tested</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Custom Tooling</span>
              <span className="text-white font-bold text-sm">Frames, Grips &amp; Covers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Product Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant mb-8">
          <div>
            <h2 className="font-headline font-bold text-xl sm:text-2xl uppercase tracking-tight text-primary">
              Available Production Models
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
              High-performance rackets and tournament shuttlecock packs available for wholesale procurement.
            </p>
          </div>
          <span className="font-mono text-xs text-on-surface-variant hidden sm:inline">
            Showing {badmintonProducts.length} Models
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {badmintonProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Small Customization & OEM Section */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Custom Option 01</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">Custom Frame Graphics</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Precision water-slide decal transfer and protective matte or gloss clear coatings featuring your custom brand livery.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Custom Option 02</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">Grip &amp; End Cap Branding</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Embossed silicone end caps, custom-printed overgrips, and specified grip circumference (G4 / G5).
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Custom Option 03</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">Custom Padded Bags</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Full-length thermal-padded racket carry cases with custom silk-screen logos, adjustable shoulder straps, and hanging loops.
            </p>
          </div>
        </div>
      </section>

      {/* Trust & Quality Summary */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="p-6 sm:p-8 bg-surface-container-low border border-outline-variant rounded flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl flex flex-col gap-1.5">
            <span className="text-xs font-mono text-secondary uppercase font-bold">STRUCTURAL RIGOR</span>
            <h3 className="font-headline font-bold text-xl uppercase tracking-tight text-primary">
              Weight &amp; Balance Verification
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Every production batch undergoes frame deflection testing, static balance point checks, and string tension limit checks prior to final packaging.
            </p>
          </div>

          <Button href="/contact?category=badminton" variant="primary" size="md" className="whitespace-nowrap">
            Request Quotation Docket →
          </Button>
        </div>
      </section>
    </div>
  );
}
