import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { HeroMontage } from '@/components/HeroMontage';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Icons } from '@/components/ui/Icons';
import { getFeaturedProducts } from '@/data/products';

export const metadata: Metadata = {
  title: 'Elvantis Global | Premium Footballs & Badmintons — Wholesale Export',
  description:
    'Elvantis Global — B2B sports supplier of match footballs and carbon badminton equipment based in Sialkot, Pakistan. Wholesale export for clubs, brands, and distributors.',
};

export default function Home() {
  const featured = getFeaturedProducts(4);

  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Montage */}
      <HeroMontage />

      {/* 2. Equipment Categories */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-outline-variant mb-8">
          <div>
            <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
              EQUIPMENT LINES
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-4xl uppercase tracking-tight text-primary mt-1">
              Product Categories
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs sm:text-sm font-headline font-bold text-primary hover:text-secondary uppercase inline-flex items-center gap-1.5"
          >
            <span>Browse Full Catalog</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Football Category Card */}
          <Link
            href="/football"
            className="group relative bg-surface-container-lowest rounded border border-outline-variant hover:border-primary overflow-hidden transition-all duration-300 shadow-xs hover:shadow-lg flex flex-col"
          >
            <div className="relative w-full aspect-[16/10] bg-slate-50 dark:bg-slate-900/60 p-6 flex items-center justify-center border-b border-outline-variant overflow-hidden">
              <Image
                src="/images/products/football/speedshell-textured-match-ball.jpg"
                alt="Seamless thermal-bonded match football"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4 group-hover:scale-108 transition-transform duration-500 ease-out"
              />
              <div className="absolute top-4 left-4">
                <Badge variant="charcoal">CATEGORY 01</Badge>
              </div>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="font-headline font-bold text-xl sm:text-2xl uppercase text-primary group-hover:text-secondary transition-colors">
                  Football Equipment
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Thermal-bonded match balls, star-panel models, winter &amp; training footballs.
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all shrink-0">
                <Icons.ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Badminton Category Card */}
          <Link
            href="/badminton"
            className="group relative bg-surface-container-lowest rounded border border-outline-variant hover:border-primary overflow-hidden transition-all duration-300 shadow-xs hover:shadow-lg flex flex-col"
          >
            <div className="relative w-full aspect-[16/10] bg-slate-50 dark:bg-slate-900/60 p-6 flex items-center justify-center border-b border-outline-variant overflow-hidden">
              <Image
                src="/images/products/badminton/nanoflare-carbon-racket-yellow.jpg"
                alt="High-modulus carbon graphite badminton racket"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4 group-hover:scale-108 transition-transform duration-500 ease-out"
              />
              <div className="absolute top-4 left-4">
                <Badge variant="charcoal">CATEGORY 02</Badge>
              </div>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="font-headline font-bold text-xl sm:text-2xl uppercase text-primary group-hover:text-secondary transition-colors">
                  Badminton Equipment
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Carbon graphite frames, tournament shuttlecocks, and protective racket bags.
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all shrink-0">
                <Icons.ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Featured Wholesale Products */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-outline-variant">
            <div>
              <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
                FEATURED PRODUCTS
              </span>
              <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary mt-1">
                Popular Wholesale Models
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs sm:text-sm font-headline font-bold text-primary hover:text-secondary uppercase inline-flex items-center gap-1"
            >
              <span>View All Models</span>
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

      {/* 4. Custom Branding & Private Label */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-surface-container-lowest p-8 sm:p-12 rounded border border-outline-variant flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-outline-variant">
            <div className="max-w-xl">
              <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
                OEM SERVICES
              </span>
              <h2 className="font-headline font-bold text-2xl sm:text-4xl uppercase tracking-tight text-primary mt-1">
                Custom Branding &amp; OEM
              </h2>
              <p className="text-sm text-on-surface-variant mt-2">
                Custom club crests, sponsor logos, Pantone color matching, and private label packaging.
              </p>
            </div>

            <Button href="/custom-orders" variant="outline" size="md">
              Custom Order Details →
            </Button>
          </div>

          {/* 3 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-surface-container-low rounded border border-outline-variant flex items-start gap-4">
              <span className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center font-bold font-mono shrink-0">
                01
              </span>
              <div>
                <h3 className="font-headline font-bold text-base uppercase text-primary">
                  Logo Printing
                </h3>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Screen-printed and heat-transfer club logos on match footballs and badminton frames.
                </p>
              </div>
            </div>

            <div className="p-5 bg-surface-container-low rounded border border-outline-variant flex items-start gap-4">
              <span className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center font-bold font-mono shrink-0">
                02
              </span>
              <div>
                <h3 className="font-headline font-bold text-base uppercase text-primary">
                  Pantone Matching
                </h3>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Color match ball panels, racket shafts, and trim coatings directly to your team colors.
                </p>
              </div>
            </div>

            <div className="p-5 bg-surface-container-low rounded border border-outline-variant flex items-start gap-4">
              <span className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center font-bold font-mono shrink-0">
                03
              </span>
              <div>
                <h3 className="font-headline font-bold text-base uppercase text-primary">
                  Packaging Options
                </h3>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Barcoded deflated polybags, printed shuttlecock tubes, and custom padded racket bags.
                </p>
              </div>
            </div>
          </div>

          {/* 3-Step Simple Order Flow */}
          <div className="pt-4 border-t border-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
            <div className="flex flex-col gap-1">
              <span className="text-secondary font-bold">Step 1</span>
              <strong className="text-primary text-sm font-sans font-bold uppercase">Send Requirements</strong>
              <span className="text-on-surface-variant">Quantities, models, and specifications.</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-secondary font-bold">Step 2</span>
              <strong className="text-primary text-sm font-sans font-bold uppercase">Sample Approval</strong>
              <span className="text-on-surface-variant">Physical sample checked before batch production.</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-secondary font-bold">Step 3</span>
              <strong className="text-primary text-sm font-sans font-bold uppercase">Wholesale Delivery</strong>
              <span className="text-on-surface-variant">FOB, CIF, or DDP export clearance.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quality & Testing Strip */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">ROUNDNESS</span>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Multi-Point Sphericity
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Precision panel measurement ensures consistent ball flight, balance, and match weight.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">DURABILITY</span>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Impact Stress Tested
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Thermal-bonded seam joints tested against repetitive mechanical impact cycles.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-secondary uppercase font-bold">INSPECTIONS</span>
            <h3 className="font-headline font-bold text-xl uppercase text-primary">
              Pre-Shipment Audits
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Third-party inspection agencies (SGS, Bureau Veritas) welcome prior to shipment dispatch.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Clean Final Quote CTA */}
      <section className="w-full bg-slate-950 text-white py-14 sm:py-18">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-5">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">
            WHOLESALE EXPORT
          </span>
          <h2 className="font-headline font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
            Request a Wholesale Quote
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
            Send your required products and quantities (MOQ: 2 Units) for an itemized export quotation.
          </p>

          <Button href="/contact" variant="white" size="lg" className="font-bold shadow-xl">
            Request a Quote →
          </Button>
        </div>
      </section>
    </div>
  );
}
