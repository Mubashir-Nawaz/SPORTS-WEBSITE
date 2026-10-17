import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = {
  title: 'About the Supplier | Sports Equipment Manufacturing & Export',
  description:
    'Dedicated B2B sports equipment supplier based in Sialkot, Pakistan. Exporting competition footballs and tournament badminton hardware to wholesale buyers globally.',
};

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Banner */}
      <section className="w-full bg-slate-950 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">About Us</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-3">
            <Badge variant="emerald" className="self-start">COMPANY PROFILE</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Export Sports Equipment Supplier
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Serving international wholesalers, importers, sports federations, teamwear brands, and academies with direct-from-origin sporting hardware.
            </p>
          </div>
        </div>
      </section>

      {/* Main Narrative Content */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6 text-sm sm:text-base text-on-surface-variant leading-relaxed">
            <div>
              <h2 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary mb-3">
                Who We Are
              </h2>
              <p>
                We are an international sports equipment supplier operating out of <strong className="text-primary font-semibold">Sialkot, Pakistan</strong> <Placeholder label="CONFIRM FACTORY LOCATION" /> — globally recognized as the historic center of world-class hand-stitched and thermal-bonded sports manufacturing.
              </p>
              <p className="mt-3">
                Our business is focused entirely on B2B commercial supply: wholesale bulk shipments and private-label OEM manufacturing of footballs and badminton equipment for foreign importers, sporting goods distributors, and sports apparel brands.
              </p>
            </div>

            <div className="pt-4 border-t border-outline-variant">
              <h2 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary mb-3">
                Our Commercial Focus
              </h2>
              <p>
                Unlike retail consumer brands, our infrastructure is built to support container-load procurement and recurring batch trade accounts. We streamline the export process: from initial tech-pack prototyping and pre-production approval to final palletized container export clearance under standard Incoterms.
              </p>
            </div>

            <div className="pt-4 border-t border-outline-variant">
              <h2 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary mb-3">
                Operational Integrity &amp; Transparency
              </h2>
              <p>
                We believe commercial trust is earned through verifiable product evidence rather than fabricated marketing statistics. We offer third-party pre-shipment inspections (e.g., SGS, Bureau Veritas) on all volume contracts and provide complete pre-shipment photography dossiers before container balance settlement.
              </p>
            </div>
          </div>

          {/* Quick Verified Facts Sidebar */}
          <div className="lg:col-span-4 p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-4">
            <h3 className="font-headline font-bold text-base uppercase text-primary pb-2 border-b border-outline-variant">
              Commercial Profile
            </h3>

            <div className="flex flex-col gap-3 text-xs font-mono">
              <div>
                <span className="text-slate-400 block uppercase">Legal Entity:</span>
                <span className="font-bold text-primary"><Placeholder label="CONFIRM COMPANY LEGAL NAME" /></span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase">Manufacturing Origin:</span>
                <span className="font-bold text-primary">Sialkot, Punjab, Pakistan</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase">Categories Supplied:</span>
                <span className="font-bold text-primary">Football &amp; Badminton Only</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase">Export Dispatch Ports:</span>
                <span className="font-bold text-primary">Karachi (Ocean) / Sialkot Dry Port</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase">Supported Terms:</span>
                <span className="font-bold text-primary">FOB, CIF, DDP, EXW</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase">Production Capacity:</span>
                <span className="font-bold text-primary"><Placeholder label="CONFIRM MONTHLY CAPACITY" /></span>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
              <Button href="/contact" variant="primary" size="sm" className="w-full text-center">
                Open Trade Account →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
