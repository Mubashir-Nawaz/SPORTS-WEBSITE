import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = {
  title: 'Custom Orders & OEM Private Label | Sports Equipment Manufacturing',
  description:
    'Private label and OEM manufacturing services for footballs and badminton equipment. Custom silkscreen printing, Pantone color matching, and custom packaging.',
};

export default function CustomOrdersPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Banner */}
      <section className="w-full bg-slate-950 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Custom Orders &amp; OEM</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-3">
            <Badge variant="emerald" className="self-start">OEM &amp; PRIVATE LABEL</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Bespoke Sports Equipment Production
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We engineer custom-branded footballs, custom-liveried badminton rackets, and tailored retail packaging for international sporting brands, leagues, school districts, and sports retail chains.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <Badge variant="charcoal" className="self-start">CAPABILITY 01</Badge>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Football Customization Options
            </h3>
            <ul className="flex flex-col gap-2 text-xs sm:text-sm text-on-surface-variant pt-2">
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Multi-Color Silkscreen &amp; Heat Transfer:</strong> High-adhesion graphics tested against turf friction.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Pantone Panel Matching:</strong> Custom casing colors matched to official club or federation guidelines.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Casing &amp; Bladder Specification:</strong> Select from textured PU, micro-dimple composite, or heavy-duty training TPU.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Custom Polybag &amp; Barcode:</strong> Deflated retail polybags with custom barcodes and inflation guides.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3">
            <Badge variant="charcoal" className="self-start">CAPABILITY 02</Badge>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Badminton Customization Options
            </h3>
            <ul className="flex flex-col gap-2 text-xs sm:text-sm text-on-surface-variant pt-2">
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Water-Slide Decal Transfers:</strong> Precision frame liveries with matte, gloss, or metallic clear coats.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Frame &amp; Shaft Tuning:</strong> High-modulus carbon weight classes (3U, 4U) and flex profiles.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Branded End Caps &amp; Grips:</strong> Molded logo butt caps and custom-printed synthetic overgrips.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">✓</span>
                <span><strong>Padded Zippered Covers:</strong> Full-length thermal-padded carry cases with custom embroidery or screen print.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* OEM Process Steps */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col gap-6">
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
            <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary">
              Step-by-Step OEM Workflow
            </h3>
            <span className="text-xs font-mono text-on-surface-variant">
              Lead Time: <Placeholder label="CONFIRM LEAD TIME" />
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
            <div className="flex flex-col gap-1.5 p-4 bg-surface-container-low rounded border border-outline-variant">
              <span className="text-secondary font-bold text-sm">01</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Tech Pack Review</span>
              <p className="text-on-surface-variant font-sans text-xs">
                Provide vector logos (AI, EPS, PDF), target dimensions, Pantone codes, and estimated order quantities.
              </p>
            </div>
            <div className="flex flex-col gap-1.5 p-4 bg-surface-container-low rounded border border-outline-variant">
              <span className="text-secondary font-bold text-sm">02</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Pre-Production Sample</span>
              <p className="text-on-surface-variant font-sans text-xs">
                A physical prototype is manufactured for your inspection, touch test, and sign-off before mass batch allocation.
              </p>
            </div>
            <div className="flex flex-col gap-1.5 p-4 bg-surface-container-low rounded border border-outline-variant">
              <span className="text-secondary font-bold text-sm">03</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Batch Production</span>
              <p className="text-on-surface-variant font-sans text-xs">
                Scheduled batch manufacturing with continuous in-line quality, weight, and sphericity checks.
              </p>
            </div>
            <div className="flex flex-col gap-1.5 p-4 bg-surface-container-low rounded border border-outline-variant">
              <span className="text-secondary font-bold text-sm">04</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Palletized Export</span>
              <p className="text-on-surface-variant font-sans text-xs">
                Master cartons palletized, wrapped, and exported under agreed Incoterms with third-party inspection sign-off.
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
              Have a tech pack or design ready?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Submit your files for an itemized OEM quotation within 24–48 hours.
            </p>
          </div>
          <Button href="/contact" variant="secondary" size="lg" className="whitespace-nowrap">
            Submit Custom Inquiry →
          </Button>
        </div>
      </section>
    </div>
  );
}
