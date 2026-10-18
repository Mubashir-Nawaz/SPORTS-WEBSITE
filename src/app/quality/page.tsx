import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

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
          <nav className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Quality &amp; Testing</span>
          </nav>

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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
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

        {/* Real Product Proof Block with Images */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col gap-6">
          <div className="border-b border-outline-variant pb-3 flex items-center justify-between">
            <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary">
              Workshop Photos &amp; Inspection
            </h3>
            <span className="text-xs font-mono text-secondary font-semibold">Real Workshop Photos</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <div className="relative w-full h-64 bg-slate-100 dark:bg-slate-900 rounded overflow-hidden border border-outline-variant p-2 flex items-center justify-center">
                <Image
                  src="/images/products/football/star-panel-match-football-green.jpg"
                  alt="Seam inspection of star-panel thermal bonded match football"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-2 hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="text-xs font-mono text-on-surface-variant">
                <strong>Football Inspection:</strong> Thermal seam check showing clean, uniform adhesive joins.
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="relative w-full h-64 bg-slate-100 dark:bg-slate-900 rounded overflow-hidden border border-outline-variant p-2 flex items-center justify-center">
                <Image
                  src="/images/products/badminton/nanoflare-isometric-frame.jpg"
                  alt="Isometric head frame and grommet inspection of high-modulus carbon racket"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-2 hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="text-xs font-mono text-on-surface-variant">
                <strong>Badminton Inspection:</strong> Carbon graphite frame and grommet inspection.
              </div>
            </div>
          </div>

          <div className="p-4 bg-surface-container-low rounded border border-outline-variant text-xs font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="opacity-70 block uppercase">Quality Testing &amp; Certifications:</span>
              <span className="text-primary font-bold"><Placeholder label="CONFIRM CERTIFICATIONS WITH OWNER" /></span>
            </div>
            <Button href="/contact" variant="primary" size="sm">
              Request Test Reports
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
