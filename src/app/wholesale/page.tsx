import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = {
  title: 'Wholesale & Global Export Information | Terms, Incoterms, MOQs',
  description:
    'Commercial export terms for international sports equipment buyers: supported Incoterms (FOB, CIF, DDP), container loading, tiered volume discounts, and payment methods.',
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
            <span className="text-white font-semibold">Wholesale &amp; Export</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-3">
            <Badge variant="emerald" className="self-start">COMMERCIAL SUPPLY</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Wholesale &amp; International Export
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Structured trade workflow designed for high-volume distributors, sporting chains, sports academies, and container buyers worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Main Parameters Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Card 1 */}
          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Incoterms</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Global Shipping Terms
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              We handle export fulfillment under standard Incoterms to match your logistics framework:
            </p>
            <ul className="text-xs font-mono text-slate-700 flex flex-col gap-1.5 pt-2">
              <li>• <strong>FOB</strong> (Karachi Port / Sialkot Dry Port)</li>
              <li>• <strong>CIF</strong> (Destination Seaport of Choice)</li>
              <li>• <strong>DDP</strong> (Delivered Duty Paid via Air or Courier)</li>
              <li>• <strong>EXW</strong> (Ex-Works Factory Pickup)</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Volumes &amp; MOQs</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Order Volume &amp; Tiers
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Transparent tier pricing calculated based on aggregate shipment volume:
            </p>
            <ul className="text-xs font-mono text-slate-700 flex flex-col gap-1.5 pt-2">
              <li>• <strong>Evaluation Batch:</strong> <Placeholder label="CONFIRM MOQ" /></li>
              <li>• <strong>Wholesale Volume:</strong> 1,000 – 5,000 units</li>
              <li>• <strong>Container Allocations:</strong> 20ft FCL / 40ft HQ</li>
              <li>• <strong>Mixed Containers:</strong> Footballs + Badminton Gear</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <span className="text-xs font-mono text-secondary uppercase font-bold">Assurance</span>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Pre-Shipment Checks
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Factory open to independent third-party inspection agencies prior to balance payment:
            </p>
            <ul className="text-xs font-mono text-slate-700 flex flex-col gap-1.5 pt-2">
              <li>• Pre-shipment AQL 2.5 random sampling</li>
              <li>• Weight, sphericity &amp; seam stress audit</li>
              <li>• Third-party agencies: SGS, Bureau Veritas, Intertek</li>
              <li>• Comprehensive pre-shipment photo dossier</li>
            </ul>
          </div>
        </div>

        {/* Packaging & Logistics Details */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col gap-6">
          <div className="border-b border-outline-variant pb-3 flex items-center justify-between">
            <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary">
              Master Packaging &amp; Container Staging
            </h3>
            <span className="text-xs font-mono text-secondary font-semibold">CBM Optimization</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            <div className="flex flex-col gap-2">
              <h4 className="font-headline font-bold text-sm uppercase text-primary">
                Football Packaging Standards
              </h4>
              <p>
                Footballs are deflated, cleaned, and sealed in individual polybags with inflation care leaflets. Packed in heavy-duty 5-ply double-wall corrugated master cartons (typically 25–50 units per carton depending on model). This minimizes wasted cubic space (CBM) and reduces international ocean freight costs per unit.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="font-headline font-bold text-sm uppercase text-primary">
                Badminton Racket Packaging Standards
              </h4>
              <p>
                Rackets are wrapped in protective polyethylene sleeves or individual padded thermal zipper bags, then layered with bubble wrap cushions into reinforced master export cartons (25–30 rackets per master). Shuttlecocks are shipped in 50-tube master cartons with foil barrier seals to prevent feather moisture loss.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-slate-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-headline font-bold text-xl uppercase text-white">
              Request a Formal Wholesale Quotation
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Submit your target destination port and estimated quantities for a 24–48h itemized price matrix.
            </p>
          </div>
          <Button href="/contact" variant="secondary" size="lg" className="whitespace-nowrap">
            Request Price Matrix →
          </Button>
        </div>
      </section>
    </div>
  );
}
