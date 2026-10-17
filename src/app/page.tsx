import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { HeroMontage } from '@/components/HeroMontage';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';
import { getFeaturedProducts } from '@/data/products';

export const metadata: Metadata = {
  title: 'B2B Sports Supplier | Football & Badminton Wholesale Export',
  description:
    'Direct B2B sports supplier specializing in match & training footballs and high-modulus carbon badminton equipment for international wholesale buyers, sporting brands, and clubs.',
};

export default function Home() {
  const featured = getFeaturedProducts(4);

  return (
    <div className="w-full flex flex-col">
      {/* 1. Cinematic Hero Montage */}
      <HeroMontage />

      {/* 2. Core Manufacturing Categories */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-outline-variant mb-8">
          <div>
            <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
              EQUIPMENT CATEGORIES
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary mt-1">
              Core Manufacturing Lines
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Wholesale production lines and custom private-label specifications built for consistent international order volume.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Football Category Card */}
          <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col justify-between gap-6 shadow-xs hover:border-primary transition-colors">
            <div className="flex flex-col gap-4">
              <div className="relative w-full h-64 rounded overflow-hidden bg-slate-100 border border-outline-variant">
                <Image
                  src="/images/products/football/speedshell-textured-match-ball.jpg"
                  alt="High-grade football equipment including seamless thermal-bonded match balls"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="charcoal">CATEGORY 01</Badge>
                </div>
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl sm:text-2xl uppercase text-primary">
                  Football Equipment
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Seamless thermal-bonded match balls, star-panel models, hybrid academy training balls, and low-bounce futsal gear manufactured to match standards.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
              <Link
                href="/football"
                className="font-headline font-bold text-sm uppercase text-primary hover:text-secondary transition-colors inline-flex items-center gap-1.5"
              >
                <span>View Football Products</span>
                <span>→</span>
              </Link>
              <div className="text-xs font-mono text-on-surface-variant">
                MOQ: <Placeholder label="CONFIRM MOQ" />
              </div>
            </div>
          </div>

          {/* Badminton Category Card */}
          <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col justify-between gap-6 shadow-xs hover:border-primary transition-colors">
            <div className="flex flex-col gap-4">
              <div className="relative w-full h-64 rounded overflow-hidden bg-slate-100 border border-outline-variant">
                <Image
                  src="/images/products/badminton/nanoflare-carbon-racket-yellow.jpg"
                  alt="High-modulus carbon graphite badminton racket and tournament equipment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="charcoal">CATEGORY 02</Badge>
                </div>
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl sm:text-2xl uppercase text-primary">
                  Badminton Equipment
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                  High-modulus carbon graphite frames, moisture-sealed tournament shuttlecock tubes, club training sets, and padded carry cases.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
              <Link
                href="/badminton"
                className="font-headline font-bold text-sm uppercase text-primary hover:text-secondary transition-colors inline-flex items-center gap-1.5"
              >
                <span>View Badminton Products</span>
                <span>→</span>
              </Link>
              <div className="text-xs font-mono text-on-surface-variant">
                MOQ: <Placeholder label="CONFIRM MOQ" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Wholesale Products */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-outline-variant">
            <div>
              <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
                WHOLESALE HARDWARE
              </span>
              <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary mt-1">
                Featured Wholesale Products
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-headline font-bold text-primary hover:underline uppercase inline-flex items-center gap-1"
            >
              <span>View Full Catalog</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. OEM & Custom Manufacturing (Factual Process) */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-outline-variant mb-8">
          <div>
            <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
              PRIVATE LABEL
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary mt-1">
              OEM &amp; Custom Manufacturing
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Custom brand graphics, Pantone color calibration, and retail packaging options for international brands and sporting clubs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface-container-lowest p-5 rounded border border-outline-variant flex flex-col gap-2">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              01
            </div>
            <h4 className="font-headline font-bold text-base uppercase text-primary mt-1">
              Custom Silk Screen
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Abrasion-resistant logo transfers on polyurethane football panels and high-tension racket frames.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-5 rounded border border-outline-variant flex flex-col gap-2">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              02
            </div>
            <h4 className="font-headline font-bold text-base uppercase text-primary mt-1">
              Pantone Alignment
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Accurate color calibration across casing materials, frame coatings, and grip trims to match team guidelines.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-5 rounded border border-outline-variant flex flex-col gap-2">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              03
            </div>
            <h4 className="font-headline font-bold text-base uppercase text-primary mt-1">
              Export Packaging
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Custom-printed shuttlecock tube sleeves, barcode polybags, padded racket carry bags, and master cartons.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-5 rounded border border-outline-variant flex flex-col gap-2">
            <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-xs font-bold">
              04
            </div>
            <h4 className="font-headline font-bold text-base uppercase text-primary mt-1">
              Material Tuning
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Adjustable casing thickness, butyl or latex bladder types, and specified carbon frame weight categories (3U/4U).
            </p>
          </div>
        </div>

        {/* 4-Step Commercial Order Workflow */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded border border-outline-variant flex flex-col gap-6">
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
            <span className="font-headline font-bold text-xs uppercase tracking-wider text-primary">
              Standard B2B Order Workflow
            </span>
            <span className="text-xs font-mono text-on-surface-variant">
              Lead Time: <Placeholder label="CONFIRM LEAD TIME" />
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
            <div className="flex flex-col gap-1.5">
              <span className="text-secondary font-bold text-sm">Step 01</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Spec Submission</span>
              <p className="text-on-surface-variant font-sans text-xs">Submit equipment quantities, vector logos, and port destination.</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-secondary font-bold text-sm">Step 02</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Sample Sign-Off</span>
              <p className="text-on-surface-variant font-sans text-xs">Physical evaluation prototype produced and approved before mass batch run.</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-secondary font-bold text-sm">Step 03</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Mass Production</span>
              <p className="text-on-surface-variant font-sans text-xs">Batch manufacturing run with in-line quality and dimensional tolerance checks.</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-secondary font-bold text-sm">Step 04</span>
              <span className="font-headline font-bold text-sm uppercase text-primary">Export Dispatch</span>
              <p className="text-on-surface-variant font-sans text-xs">Container palletization, final inspection, and bill of lading export clearance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quality & Evidence Over Claims */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-outline-variant">
            <div>
              <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
                QUALITY RIGOR
              </span>
              <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary mt-1">
                Quality Verification &amp; Testing
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
              Evidence-based testing procedures for physical durability, seam integrity, and balance calibration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-2">
              <h4 className="font-headline font-bold text-base uppercase text-primary">
                Sphericity &amp; Geometry
              </h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Multi-point laser sphericity checks across football panels ensure true roll and predictable aerodynamics. Rackets undergo static balance point calibration.
              </p>
            </div>

            <div className="p-5 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-2">
              <h4 className="font-headline font-bold text-base uppercase text-primary">
                Impact &amp; Air Retention
              </h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Repetitive mechanical impact stress testing checks thermal seam adherence and bladder pressure retention over extended play cycles.
              </p>
            </div>

            <div className="p-5 bg-surface-container-low rounded border border-outline-variant flex flex-col gap-2">
              <h4 className="font-headline font-bold text-base uppercase text-primary">
                Inspection Documentation
              </h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Standard batch test certificates and third-party inspection sign-offs are accommodated prior to dispatch.
                <span className="block mt-2 font-mono text-xs">
                  Certificates: <Placeholder label="CONFIRM CERTIFICATIONS" />
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Company Profile Block (Honest, Verified Facts Only) */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
              COMPANY OVERVIEW
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary">
              Export Sports Supplier
            </h2>
            <div className="h-1 w-12 bg-primary"></div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
            <p>
              We are an export sports supplier located in <strong className="text-primary font-semibold">Sialkot, Pakistan</strong> <Placeholder label="CONFIRM FACTORY LOCATION" />, specializing in football and badminton equipment for international wholesale buyers, sports distributors, sporting goods retailers, and academies.
            </p>
            <p>
              Our export management team coordinates standard export clearance, master carton palletization, and commercial invoices under standard Incoterms (FOB, CIF, or DDP) to major seaports and air freight terminals worldwide.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-mono text-primary font-semibold">
              <span>• Container Loading Facilities</span>
              <span>• Full OEM Private Label Support</span>
              <span>• Direct Commercial Pricing</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Focused Final CTA Banner */}
      <section className="w-full bg-slate-900 text-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-6">
          <Badge variant="emerald">COMMERCIAL INQUIRIES</Badge>
          <h2 className="font-headline font-bold text-2xl sm:text-4xl uppercase tracking-tight text-white leading-tight">
            Ready to discuss wholesale pricing or custom production?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Submit your target equipment categories, estimated quantities, and delivery port to receive a formal quotation docket within 24 to 48 hours.
          </p>

          <Button href="/contact" variant="secondary" size="lg" className="font-bold">
            Request a Commercial Quote →
          </Button>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Direct export inquiry response within 24 hours</span>
          </div>
        </div>
      </section>
    </div>
  );
}
