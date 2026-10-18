import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'About Elvantis Global | Sports Equipment Export & Manufacturing',
  description:
    'Elvantis Global is a B2B sports supplier located in Sialkot, Pakistan. Exporting competition footballs and tournament badminton equipment to wholesale buyers globally.',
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
            <Badge variant="emerald" className="self-start">COMPANY OVERVIEW</Badge>
            <h1 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Elvantis Global
            </h1>
            <p className="text-base sm:text-lg text-emerald-400 font-medium">
              Premium Footballs &amp; Badmintons
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Supplying international wholesale buyers, sporting brands, and clubs with football and badminton equipment directly from Sialkot, Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* Main Narrative Content */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 flex flex-col gap-8 text-sm sm:text-base text-on-surface-variant leading-relaxed">
            <div>
              <h2 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary mb-2">
                Who We Are
              </h2>
              <p>
                Elvantis Global is an export sports supplier located in <strong className="text-primary font-semibold">Sialkot, Pakistan</strong>, the world&apos;s leading hub for football and athletic goods manufacturing.
              </p>
              <p className="mt-2">
                Our operations are dedicated to B2B wholesale: direct export orders, container shipments, and private label OEM manufacturing for sports brands, clubs, academies, and distributors.
              </p>
            </div>

            <div className="pt-6 border-t border-outline-variant">
              <h2 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary mb-2">
                Wholesale Export Operations
              </h2>
              <p>
                From custom specification development and physical sample approval to final container palletization and export customs clearance, we maintain a reliable supply chain under standard international commercial terms (FOB, CIF, or DDP).
              </p>
            </div>

            <div className="pt-6 border-t border-outline-variant">
              <h2 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary mb-2">
                Inspection &amp; Quality Evidence
              </h2>
              <p>
                We welcome independent third-party inspections (such as SGS, Bureau Veritas, or Intertek) on all batch orders before final balance settlement, supported by complete pre-shipment photo and video reports.
              </p>
            </div>
          </div>

          {/* Verified Facts Sidebar */}
          <div className="lg:col-span-4 p-6 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-4">
            <h3 className="font-headline font-bold text-base uppercase text-primary pb-2 border-b border-outline-variant">
              Company Facts
            </h3>

            <div className="flex flex-col gap-3 text-xs font-mono">
              <div>
                <span className="opacity-70 block uppercase">Company Name:</span>
                <span className="font-bold text-primary">Elvantis Global</span>
              </div>
              <div>
                <span className="opacity-70 block uppercase">Origin:</span>
                <span className="font-bold text-primary">Sialkot, Punjab, Pakistan</span>
              </div>
              <div>
                <span className="opacity-70 block uppercase">Primary Focus:</span>
                <span className="font-bold text-primary">Football &amp; Badminton Equipment</span>
              </div>
              <div>
                <span className="opacity-70 block uppercase">Minimum Order (MOQ):</span>
                <span className="font-bold text-secondary">2 Units</span>
              </div>
              <div>
                <span className="opacity-70 block uppercase">Commercial Terms:</span>
                <span className="font-bold text-primary">FOB, CIF, DDP</span>
              </div>
              <div>
                <span className="opacity-70 block uppercase">Export Ports:</span>
                <span className="font-bold text-primary">Karachi Port / Sialkot Dry Port</span>
              </div>
              <div>
                <span className="opacity-70 block uppercase">Email:</span>
                <a href="mailto:maratabnawaz1486@gmail.com" className="font-bold text-primary hover:underline break-all">
                  maratabnawaz1486@gmail.com
                </a>
              </div>
              <div>
                <span className="opacity-70 block uppercase">WhatsApp:</span>
                <a href="https://wa.me/923358020079" target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                  +92 335 8020079
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant">
              <Button href="/contact" variant="primary" size="sm" className="w-full text-center">
                Request a Quote →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
