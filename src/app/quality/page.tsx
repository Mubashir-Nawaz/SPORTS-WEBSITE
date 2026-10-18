import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Quality Standards & Product Testing | Elvantis Global',
  description:
    'Evidence-based quality control from Elvantis Global: football sphericity checks, seam endurance tests, air retention, and carbon racket calibration.',
};

export default function QualityPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Banner */}
      <section className="w-full bg-slate-950 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <Badge variant="emerald" className="self-start">TESTED QUALITY</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Quality Standards &amp; Product Testing
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We check every batch for durability, accurate dimensions, and seam strength before it leaves the factory.
            </p>
          </div>
        </div>
      </section>

      {/* Real Inspection Evidence Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              01
            </div>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Roundness &amp; Weight Checks
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Every football batch is measured across multiple points to ensure consistent roundness, true bounce, and official match weight (±5g).
            </p>
          </div>

          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              02
            </div>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Impact &amp; Seam Strength
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Thermal-bonded footballs undergo repetitive mechanical shooting tests to verify that seams remain tightly sealed under heavy use.
            </p>
          </div>

          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              03
            </div>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Air Retention &amp; Water Resistance
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Inflated balls undergo 72-hour pressure loss tests, and thermal seams are submerged in water baths to verify low moisture absorption.
            </p>
          </div>
        </div>

        {/* Quality Assurance Verification Banner */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-headline font-bold text-lg sm:text-xl uppercase text-primary">
              Pre-Shipment Inspection &amp; Batch Testing
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-xl">
              Every production batch is inspected before packing. We accommodate buyer-specified third-party inspection agencies prior to dispatch from Sialkot.
            </p>
          </div>
          <Button href="/contact" variant="primary" size="md" className="whitespace-nowrap font-bold shrink-0">
            Request Quote &amp; Test Parameters →
          </Button>
        </div>
      </section>
    </div>
  );
}
