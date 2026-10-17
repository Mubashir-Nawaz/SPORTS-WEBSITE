import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | B2B Commercial Data Handling',
  description: 'B2B commercial privacy policy detailing inquiry data protection and NDA handling.',
};

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <nav className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-primary font-semibold">Privacy Policy</span>
      </nav>

      <h1 className="font-headline font-bold text-3xl uppercase tracking-tight text-primary mb-6">
        B2B Commercial Privacy Policy
      </h1>

      <div className="flex flex-col gap-6 text-sm text-on-surface-variant leading-relaxed">
        <p>
          This policy explains how commercial business contact information, tech packs, and procurement data submitted through our quotation forms are collected and managed.
        </p>

        <div>
          <h2 className="font-headline font-bold text-lg uppercase text-primary mb-2">1. Information We Collect</h2>
          <p>
            We collect information strictly necessary to process commercial export inquiries: contact person name, company/club name, corporate email, destination port, telephone/WhatsApp number, and optional tech pack design files. We never sell or rent commercial contact details to third-party marketing brokers.
          </p>
        </div>

        <div>
          <h2 className="font-headline font-bold text-lg uppercase text-primary mb-2">2. Confidentiality &amp; NDA Handling</h2>
          <p>
            All submitted design files, vector artwork, proprietary specifications, and tech packs are treated with commercial confidentiality under standard mutual non-disclosure principles. They are accessed exclusively by our export engineering team to calculate tooling and manufacturing estimates.
          </p>
        </div>

        <div>
          <h2 className="font-headline font-bold text-lg uppercase text-primary mb-2">3. Data Retention &amp; Rights</h2>
          <p>
            Inquiry logs are maintained only as long as necessary to coordinate commercial communications and freight fulfillment. You may request the deletion of your quotation dossier or technical artwork at any time by contacting our trade desk.
          </p>
        </div>
      </div>
    </div>
  );
}
