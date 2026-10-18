import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Icons } from '@/components/ui/Icons';

export const metadata: Metadata = {
  title: 'Wholesale & Global Export Terms | Elvantis Global',
  description:
    'Commercial export terms from Elvantis Global: supported Incoterms (FOB, CIF, DDP), container loading, MOQ from 2 units, and quality inspection support.',
};

export default function WholesalePage() {
  return (
    <div className="w-full flex flex-col">
      {/* Banner */}
      <section className="w-full bg-slate-950 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Wholesale</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-3">
            <Badge variant="emerald" className="self-start">WHOLESALE EXPORT</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Export Terms &amp; Wholesale Supply
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Export supply from Elvantis Global for international distributors, clubs, and sports brands with order quantities starting from 2 units.
            </p>
          </div>
        </div>
      </section>

      {/* Main Parameters Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Card 1 */}
          <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <span className="text-xs font-mono text-secondary uppercase font-bold">SHIPPING TERMS</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Global Incoterms
            </h3>
            <ul className="text-xs sm:text-sm text-on-surface-variant flex flex-col gap-2 pt-2">
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>FOB:</strong> Karachi Port &amp; Sialkot Dry Port</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>CIF:</strong> Direct to your destination seaport</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>DDP:</strong> Door-to-door delivery with customs cleared</span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <span className="text-xs font-mono text-secondary uppercase font-bold">VOLUMES &amp; MOQ</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Order Quantities
            </h3>
            <ul className="text-xs sm:text-sm text-on-surface-variant flex flex-col gap-2 pt-2">
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Sample Order:</strong> MOQ from 2 Units</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Standard Batch:</strong> 100 – 5,000 units</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>FCL Containers:</strong> 20ft &amp; 40ft HQ loads</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Mixed Orders:</strong> Footballs + Rackets in one shipment</span>
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <span className="text-xs font-mono text-secondary uppercase font-bold">QUALITY ASSURANCE</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Inspections
            </h3>
            <ul className="text-xs sm:text-sm text-on-surface-variant flex flex-col gap-2 pt-2">
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span>Third-party inspection friendly (SGS, BV, Intertek)</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span>Pre-shipment batch photo reports</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span>Roundness, weight, and seam checks</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span>Transparent export documentation</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Master Packaging Strip */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Palletized Export Packaging
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
              All goods are packed in heavy-duty 5-ply double-wall corrugated master cartons, optimized for CBM container loading to reduce shipping cost per unit.
            </p>
          </div>

          <Button href="/contact" variant="primary" size="md">
            Request Shipping Quote
          </Button>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full bg-slate-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-headline font-bold text-xl uppercase text-white">
              Get an Itemized Wholesale Quote
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Tell us your destination port and required items for commercial export terms.
            </p>
          </div>
          <Button href="/contact" variant="white" size="lg" className="whitespace-nowrap font-bold">
            Request Quote →
          </Button>
        </div>
      </section>
    </div>
  );
}
