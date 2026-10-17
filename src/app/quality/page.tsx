import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = {
  title: 'Quality Control & Product Evidence | Testing Rigor',
  description:
    'Evidence-based quality control procedures: football sphericity laser measurement, impact seam endurance, air retention tests, and carbon racket balance calibration.',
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
            <Badge variant="emerald" className="self-start">EVIDENCE OVER ADJECTIVES</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Quality Assurance &amp; Testing Rigor
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We prioritize verifiable manufacturing standards, calibrated dimensional tolerances, and independent pre-shipment auditing over empty marketing claims.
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
              Multi-Axis Sphericity &amp; Weight
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Every production batch undergoes multi-point diameter checks across 16 geometric axes. This ensures zero panel lopsidedness, true roll consistency, and tight weight tolerances (±5g) matching international match regulations.
            </p>
          </div>

          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              02
            </div>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Mechanical Impact Stress Testing
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Thermal-bonded footballs are subject to high-cycle mechanical shooting drum tests at 50 km/h against steel backboards to confirm that heat-sealed seam joints do not delaminate under continuous impact.
            </p>
          </div>

          <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              03
            </div>
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              Air Retention &amp; Moisture Barrier
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Inflated balls are placed in 72-hour pressure-drop chambers to test butyl valve core seals. Thermal-bonded balls are submerged under pressurized water baths to guarantee water absorption below 1.0%.
            </p>
          </div>
        </div>

        {/* Real Product Proof Block with Images */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col gap-6">
          <div className="border-b border-outline-variant pb-3 flex items-center justify-between">
            <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary">
              Physical Product Evidence
            </h3>
            <span className="text-xs font-mono text-secondary font-semibold">Genuine Workshop Assets</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <div className="relative w-full h-64 bg-slate-100 rounded overflow-hidden border border-outline-variant">
                <Image
                  src="/images/products/football/star-panel-match-football-green.jpg"
                  alt="Seam inspection of star-panel thermal bonded match football"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="text-xs font-mono text-on-surface-variant">
                <strong>Football Inspection:</strong> Seamless thermal bond inspection showing uniform adhesive groove margins.
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="relative w-full h-64 bg-slate-100 rounded overflow-hidden border border-outline-variant">
                <Image
                  src="/images/products/badminton/nanoflare-isometric-frame.jpg"
                  alt="Isometric head frame and grommet inspection of high-modulus carbon racket"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="text-xs font-mono text-on-surface-variant">
                <strong>Badminton Inspection:</strong> High-modulus carbon graphite frame mold inspection prior to stringing.
              </div>
            </div>
          </div>

          <div className="p-4 bg-surface-container-low rounded border border-outline-variant text-xs font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-slate-400 block uppercase">Test Reports &amp; Certification Status:</span>
              <span className="text-primary font-bold"><Placeholder label="CONFIRM CERTIFICATIONS WITH OWNER" /></span>
            </div>
            <Button href="/contact" variant="primary" size="sm">
              Request Lab Test Dossier
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
