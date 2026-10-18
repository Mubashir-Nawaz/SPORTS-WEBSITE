import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { QuoteForm } from '@/components/QuoteForm';

export const metadata: Metadata = {
  title: 'Request a Quote | Elvantis Global',
  description:
    'Request an itemized wholesale quote for match footballs and badminton equipment from Elvantis Global. Direct export from Sialkot, Pakistan.',
};

export default function ContactPage() {
  return (
    <div className="w-full flex flex-col py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto w-full flex flex-col gap-6">
        {/* Navigation Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-mono uppercase text-on-surface-variant">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-primary font-semibold">Request a Quote</span>
        </nav>

        {/* Clean Header */}
        <div className="flex flex-col gap-2">
          <h1 className="font-headline font-bold text-2xl sm:text-4xl uppercase tracking-tight text-primary">
            Request a Commercial Quote
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Submit your product and quantity requirements (MOQ: 2 Units). We will review and provide itemized export pricing.
          </p>
        </div>

        {/* Direct Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="p-3.5 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-1">
            <span className="text-on-surface-variant uppercase text-[10px]">Direct Email</span>
            <a
              href="mailto:maratabnawaz1486@gmail.com"
              className="font-bold text-primary hover:text-secondary transition-colors underline break-all text-xs"
            >
              maratabnawaz1486@gmail.com
            </a>
          </div>

          <div className="p-3.5 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-1">
            <span className="text-on-surface-variant uppercase text-[10px]">Direct WhatsApp / Phone</span>
            <a
              href="https://wa.me/923358020079"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline transition-colors text-xs"
            >
              +92 335 8020079
            </a>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-surface-container-lowest rounded border border-outline-variant p-6 sm:p-8 shadow-xs">
          <QuoteForm />
        </div>

        {/* Reassurance Footer */}
        <p className="text-center text-xs text-on-surface-variant">
          Export shipments handled via FOB, CIF, or DDP. Sialkot, Pakistan.
        </p>
      </div>
    </div>
  );
}
