import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = {
  title: 'Football Equipment Wholesale | Match & Training Balls Supplier',
  description:
    'Direct factory supply of thermal-bonded match footballs, star-panel competition balls, winter high-vis footballs, and hybrid training equipment for clubs, brands, and distributors.',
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
                <Badge variant="emerald">MANUFACTURING LINE</Badge>
                <span className="text-xs font-mono text-slate-400">SIALKOT EXPORT ORIGIN</span>
              </div>
              <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
                Football &amp; Soccer Equipment
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Direct production of seamless thermal-bonded match footballs, precision hybrid training balls, and bespoke OEM club models engineered for international wholesale supply.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact?category=football" variant="secondary" size="md">
                Request Football Quote
              </Button>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-800 text-xs font-mono text-slate-300">
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Seam Technology</span>
              <span className="text-white font-bold text-sm">Thermal &amp; Hybrid</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">MOQ Guidance</span>
              <span className="text-white font-bold text-sm"><Placeholder label="CONFIRM MOQ" /></span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Testing</span>
              <span className="text-white font-bold text-sm">Sphericity &amp; Air Retention</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px] uppercase">Branding</span>
              <span className="text-white font-bold text-sm">100% Private Label</span>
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
              Select an equipment model to inspect technical specifications or request a custom quotation.
            </p>
          </div>
          <span className="font-mono text-xs text-on-surface-variant hidden sm:inline">
            Showing {footballs.length} Models
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {footballs.map((ball) => (
            <ProductCard key={ball.id} product={ball} />
          ))}
        </div>
      </section>

      {/* Small Customization & OEM Section */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Custom Option 01</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">Club Crests &amp; Silk Screen</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Durable multi-color printing on unbranded polyurethane panels tested to resist peeling and turf abrasion during match play.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Custom Option 02</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">Pantone Color Matching</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Precise match across casing panels, seams, and graphic accents to maintain your team or brand identity standards.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Custom Option 03</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">Export Packaging</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Custom polybags with EAN/UPC barcoding, inflation instruction sheets, and export-grade 5-ply corrugated master cartons.
            </p>
          </div>
        </div>
      </section>

      {/* Trust & Evidence Summary */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="p-6 sm:p-8 bg-surface-container-low border border-outline-variant rounded flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl flex flex-col gap-1.5">
            <span className="text-xs font-mono text-secondary uppercase font-bold">QUALITY VERIFICATION</span>
            <h3 className="font-headline font-bold text-xl uppercase tracking-tight text-primary">
              Pre-Shipment Inspection Ready
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              We welcome third-party pre-shipment inspections (e.g., SGS, Bureau Veritas) at our packing facilities prior to balance payment and container dispatch.
            </p>
          </div>

          <Button href="/contact?category=football" variant="primary" size="md" className="whitespace-nowrap">
            Request Quotation Docket →
          </Button>
        </div>
      </section>
    </div>
  );
}
