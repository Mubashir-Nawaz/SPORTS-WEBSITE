import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Wholesale Terms of Supply | Export Quotations',
  description: 'Commercial wholesale supply terms covering quotations, Incoterms, and inspection procedures.',
};

export default function TermsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <nav className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-primary font-semibold">Wholesale Terms</span>
      </nav>

      <h1 className="font-headline font-bold text-3xl uppercase tracking-tight text-primary mb-6">
        Terms of Wholesale Supply
      </h1>

      <div className="flex flex-col gap-6 text-sm text-on-surface-variant leading-relaxed">
        <div>
          <h2 className="font-headline font-bold text-lg uppercase text-primary mb-2">1. Quotations &amp; Validity</h2>
          <p>
            Commercial price quotes delivered via email or PDF dockets are valid for 30 calendar days from the date of issue, unless otherwise specified, subject to currency exchange rate and raw material polyurethane/graphite market fluctuations.
          </p>
        </div>

        <div>
          <h2 className="font-headline font-bold text-lg uppercase text-primary mb-2">2. Minimum Order Quantities (MOQ)</h2>
          <p>
            Standard wholesale orders and custom OEM production runs are subject to agreed minimum volume tiers per product line. Sampling orders are arranged on an evaluation fee basis credited against initial production batches.
          </p>
        </div>

        <div>
          <h2 className="font-headline font-bold text-lg uppercase text-primary mb-2">3. Pre-Shipment Inspection</h2>
          <p>
            Buyers have the right to appoint independent accredited inspection agencies (e.g. SGS, Bureau Veritas) to inspect finished batches prior to final balance dispatch.
          </p>
        </div>

        <div>
          <h2 className="font-headline font-bold text-lg uppercase text-primary mb-2">4. Incoterms &amp; Freight</h2>
          <p>
            All international shipments are governed by ICC Incoterms 2020 (FOB, CIF, CFR, DDP, or EXW as confirmed in the proforma invoice).
          </p>
        </div>
      </div>
    </div>
  );
}
