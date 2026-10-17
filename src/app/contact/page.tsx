import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { QuoteForm } from '@/components/QuoteForm';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';

export const metadata: Metadata = {
  title: 'Request a Commercial Quote | Direct Factory RFQ Docket',
  description:
    'Submit your wholesale football or badminton equipment requirements for an itemized FOB/CIF commercial quotation docket within 24 to 48 hours.',
};

export default function ContactPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Top Utility Context Bar */}
      <section className="w-full bg-surface-container-low border-b border-outline-variant py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <nav className="flex items-center gap-2 uppercase text-on-surface-variant">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary font-semibold">Request a Quote</span>
          </nav>

          <div className="flex items-center gap-3">
            <Badge variant="emerald">DIRECT FACTORY RFQ</Badge>
            <span className="text-on-surface-variant">Average Response: Within 24 Hours</span>
          </div>
        </div>
      </section>

      {/* Title & Context Banner */}
      <section className="w-full bg-surface-container-lowest border-b border-outline-variant py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider mb-2 block">
              B2B COMMERCIAL INTAKE
            </span>
            <h1 className="font-headline font-bold text-3xl sm:text-4xl uppercase tracking-tight text-primary">
              Request a Commercial Quote
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
              Factory-direct FOB/CIF pricing, sample lead times, and container volume schedules tailored to your specifications within 24 to 48 hours.
            </p>
          </div>

          <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-slate-700 self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Trade Sales Desk Open for International Inquiries</span>
          </div>
        </div>
      </section>

      {/* Main 2-Column RFQ Layout (Matching Stitch reference) */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Form Intake (8 Cols on desktop) */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded border border-outline-variant p-6 sm:p-8 shadow-xs">
            <QuoteForm />
          </div>

          {/* Right Column: Commercial Assurance & Guidance (4 Cols on desktop) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Step Timeline Card */}
            <div className="bg-surface-container-lowest p-6 rounded border border-outline-variant flex flex-col gap-4 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
                <h3 className="font-headline font-bold text-sm uppercase text-primary">
                  What Happens Next
                </h3>
                <span className="text-xs font-mono text-secondary font-semibold">RFQ Process</span>
              </div>

              <div className="flex flex-col gap-3 font-mono text-xs">
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded bg-slate-100 text-slate-800 font-bold flex items-center justify-center shrink-0">1</span>
                  <div className="flex items-center justify-between w-full">
                    <span className="font-sans font-medium text-primary">Engineering Review</span>
                    <span className="text-secondary">&lt; 12 hrs</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded bg-slate-100 text-slate-800 font-bold flex items-center justify-center shrink-0">2</span>
                  <div className="flex items-center justify-between w-full">
                    <span className="font-sans font-medium text-primary">FOB/CIF Price Matrix</span>
                    <span className="text-secondary">&lt; 24 hrs</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded bg-slate-100 text-slate-800 font-bold flex items-center justify-center shrink-0">3</span>
                  <div className="flex items-center justify-between w-full">
                    <span className="font-sans font-medium text-primary">Sample Prototyping</span>
                    <span className="text-slate-400">7-10 Days</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded bg-slate-100 text-slate-800 font-bold flex items-center justify-center shrink-0">4</span>
                  <div className="flex items-center justify-between w-full">
                    <span className="font-sans font-medium text-primary">Production &amp; QA</span>
                    <span className="text-slate-400">Pre-Shipment</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Export Parameters Card */}
            <div className="bg-surface-container-lowest p-6 rounded border border-outline-variant flex flex-col gap-3 shadow-xs">
              <h3 className="font-headline font-bold text-sm uppercase text-primary pb-2 border-b border-outline-variant">
                Export Parameters
              </h3>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                  <span className="text-slate-400 text-[10px] block uppercase">MOQ Guidance</span>
                  <span className="font-bold text-primary"><Placeholder label="CONFIRM MOQ" /></span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                  <span className="text-slate-400 text-[10px] block uppercase">Dispatch Ports</span>
                  <span className="font-bold text-primary">Karachi / Sialkot</span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                  <span className="text-slate-400 text-[10px] block uppercase">Supported Terms</span>
                  <span className="font-bold text-primary">FOB, CIF, DDP</span>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                  <span className="text-slate-400 text-[10px] block uppercase">Inspections</span>
                  <span className="font-bold text-primary">SGS / BV Friendly</span>
                </div>
              </div>
            </div>

            {/* Direct Trade Desk Contact Card */}
            <div className="bg-slate-900 text-white p-6 rounded flex flex-col gap-3 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 uppercase font-bold tracking-wider">
                  Direct Trade Desk
                </span>
                <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Active Desk
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Need immediate volume clarification or urgent air freight quotes? Connect with our export sales desk directly.
              </p>

              <div className="flex flex-col gap-2 pt-2 text-xs font-mono">
                <div className="p-2.5 bg-slate-800 rounded border border-slate-700">
                  <span className="text-slate-400 block text-[10px] uppercase">Corporate Email:</span>
                  <span className="text-slate-200"><Placeholder label="CONFIRM EMAIL" /></span>
                </div>
                <div className="p-2.5 bg-slate-800 rounded border border-slate-700">
                  <span className="text-slate-400 block text-[10px] uppercase">WhatsApp Export Liaison:</span>
                  <span className="text-slate-200"><Placeholder label="CONFIRM WHATSAPP" /></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
