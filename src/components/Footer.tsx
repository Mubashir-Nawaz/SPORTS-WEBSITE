import React from 'react';
import Link from 'next/link';
import { Placeholder } from '@/components/ui/Placeholder';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-outline-variant">
          {/* Column 1: Brand & Overview */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-primary text-on-primary rounded flex items-center justify-center font-bold text-base">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <span className="font-headline font-bold text-lg tracking-tight uppercase text-primary">
                SPORTS<span className="text-secondary ml-0.5">MFG</span>
              </span>
            </Link>

            <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm">
              Direct B2B sports supplier specializing in match &amp; training footballs and high-modulus badminton equipment for international wholesale buyers, sporting brands, academies, and clubs.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono text-on-surface-variant">
              <span>Origin:</span>
              <span className="font-semibold text-primary">Sialkot, Pakistan</span>
              <Placeholder label="CONFIRM FACTORY LOCATION" />
            </div>
          </div>

          {/* Column 2: Equipment Lines */}
          <div className="flex flex-col gap-3">
            <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-primary">
              Equipment Lines
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <li>
                <Link href="/football" className="hover:text-primary transition-colors">
                  Football Equipment
                </Link>
              </li>
              <li>
                <Link href="/football" className="hover:text-primary transition-colors">
                  Match &amp; Training Balls
                </Link>
              </li>
              <li>
                <Link href="/badminton" className="hover:text-primary transition-colors">
                  Badminton Rackets
                </Link>
              </li>
              <li>
                <Link href="/badminton" className="hover:text-primary transition-colors">
                  Shuttlecocks &amp; Accessories
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-primary transition-colors font-medium text-primary">
                  All Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Commercial Services */}
          <div className="flex flex-col gap-3">
            <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-primary">
              Wholesale &amp; OEM
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <li>
                <Link href="/custom-orders" className="hover:text-primary transition-colors">
                  Custom OEM Branding
                </Link>
              </li>
              <li>
                <Link href="/wholesale" className="hover:text-primary transition-colors">
                  Wholesale &amp; Export Terms
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-primary transition-colors">
                  Quality Control &amp; Testing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About the Supplier
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors font-medium text-secondary">
                  Request Commercial Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Export Desk */}
          <div className="flex flex-col gap-3">
            <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-primary">
              Direct Trade Desk
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Wholesale inquiry handling for international container shipments (FCL/LCL).
            </p>
            <div className="flex flex-col gap-2 pt-1 font-mono text-xs">
              <div>
                <span className="text-on-surface-variant block">Email:</span>
                <Placeholder label="CONFIRM EMAIL" />
              </div>
              <div>
                <span className="text-on-surface-variant block">WhatsApp / Phone:</span>
                <Placeholder label="CONFIRM WHATSAPP" />
              </div>
              <div>
                <span className="text-on-surface-variant block">Response Time:</span>
                <span className="text-secondary font-semibold">24–48 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-on-surface-variant">
          <div>
            © 2026 Sports Supplier. All international wholesale rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Wholesale Terms
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Inquiry Docket
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
