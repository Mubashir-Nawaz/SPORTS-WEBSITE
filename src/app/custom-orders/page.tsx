import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Icons } from '@/components/ui/Icons';
import { CustomQuoteForm } from '@/components/CustomQuoteForm';

export const metadata: Metadata = {
  title: 'Custom Orders & OEM Private Label | Elvantis Global',
  description:
    'Private label and OEM manufacturing services for footballs and badminton equipment from Elvantis Global. Custom silkscreen printing, Pantone color matching, and custom packaging.',
};

export default function CustomOrdersPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Banner */}
      <section className="w-full bg-slate-950 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <Badge variant="emerald" className="self-start">CUSTOM PRODUCTION</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Custom Branding &amp; OEM
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We manufacture footballs and badminton gear with your club logo, custom brand colors, and custom retail packaging.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Football Customization */}
          <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-4">
            <Badge variant="charcoal" className="self-start">FOOTBALL OEM</Badge>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Football Options
            </h3>
            <ul className="flex flex-col gap-3 text-xs sm:text-sm text-on-surface-variant">
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Logo Printing:</strong> Silk-screen and durable heat-transfer printing.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Pantone Matching:</strong> Panel colors matched to official club palettes.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Materials:</strong> Textured PU, composite foam, and custom bladders.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Packaging:</strong> Custom polybags with your barcode and care tags.</span>
              </li>
            </ul>
          </div>

          {/* Badminton Customization */}
          <div className="p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-4">
            <Badge variant="charcoal" className="self-start">BADMINTON OEM</Badge>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Badminton Options
            </h3>
            <ul className="flex flex-col gap-3 text-xs sm:text-sm text-on-surface-variant">
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Frame Decals:</strong> Matte, gloss, and metallic custom frame designs.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Frame Weight:</strong> Carbon 3U and 4U weight specifications.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Grips &amp; Caps:</strong> Custom printed grips and molded logo butt caps.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                <span><strong>Racket Covers:</strong> Padded carry bags with custom embroidery.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* OEM Process Steps */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col gap-6">
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
            <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary">
              Order Workflow
            </h3>
            <span className="text-xs font-mono text-on-surface-variant">
              Lead Time: Quoted per production batch
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-1">
              <span className="text-secondary font-bold text-sm">01</span>
              <strong className="text-primary text-sm font-sans font-bold uppercase">Submit Design</strong>
              <span className="text-on-surface-variant font-sans text-xs">Send logo files, Pantone codes, and quantities.</span>
            </div>
            <div className="p-4 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-1">
              <span className="text-secondary font-bold text-sm">02</span>
              <strong className="text-primary text-sm font-sans font-bold uppercase">Sample Check</strong>
              <span className="text-on-surface-variant font-sans text-xs">Physical sample produced for your review.</span>
            </div>
            <div className="p-4 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-1">
              <span className="text-secondary font-bold text-sm">03</span>
              <strong className="text-primary text-sm font-sans font-bold uppercase">Production</strong>
              <span className="text-on-surface-variant font-sans text-xs">Batch manufacturing with in-line checks.</span>
            </div>
            <div className="p-4 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-1">
              <span className="text-secondary font-bold text-sm">04</span>
              <strong className="text-primary text-sm font-sans font-bold uppercase">Export Shipping</strong>
              <span className="text-on-surface-variant font-sans text-xs">Cartons palletized for FOB, CIF, or DDP.</span>
            </div>
          </div>
        </div>

        {/* Direct OEM Quote Form Section */}
        <div id="custom-quote-section" className="bg-surface-container-lowest p-6 sm:p-10 rounded border border-outline-variant shadow-xs flex flex-col gap-6 mt-8">
          <div>
            <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
              DIRECT OEM INQUIRY
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary mt-1">
              Submit Your Custom / OEM Specifications
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Upload your logo files or tech pack (PNG, PDF, SVG, AI up to 10MB) or specify your target requirements (MOQ: 50 Units).
            </p>
          </div>

          <CustomQuoteForm />
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="w-full bg-slate-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-headline font-bold text-xl uppercase text-white">
              Prefer to discuss your project directly?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Message our production desk on WhatsApp or email your tech pack.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/923358020079"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#25D366] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#20ba59] transition-colors"
            >
              WhatsApp Us
            </a>
            <Button href="/contact?type=simple" variant="white" size="lg" className="whitespace-nowrap font-bold">
              Standard Quote →
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
