import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-outline-variant">
          {/* Column 1: Brand & Overview */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center group shrink-0" aria-label="Elvantis Global">
              <Image
                src="/logo/elvantis_horizontal_color.svg"
                alt="Elvantis Global - Sports Equipment Supplier"
                width={150}
                height={38}
                className="h-8 w-auto object-contain dark:hidden"
              />
              <Image
                src="/logo/elvantis_horizontal_reverse.svg"
                alt="Elvantis Global - Sports Equipment Supplier"
                width={150}
                height={38}
                className="h-8 w-auto object-contain hidden dark:block"
              />
            </Link>

            <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm">
              Direct B2B sports supplier specializing in match &amp; training footballs and high-modulus badminton equipment for international wholesale buyers, sporting brands, academies, and clubs.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono text-on-surface-variant">
              <span>Origin:</span>
              <span className="font-semibold text-primary">Sialkot, Pakistan</span>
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
                  Badminton Racket Sets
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
              Factory Contact
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Export inquiry handling for global shipments (container and small orders).
            </p>
            <div className="flex flex-col gap-2 pt-1 font-mono text-xs">
              <div>
                <span className="text-on-surface-variant block">Email:</span>
                <a
                  href="mailto:maratabnawaz1486@gmail.com"
                  className="font-semibold text-primary hover:text-secondary transition-colors"
                >
                  maratabnawaz1486@gmail.com
                </a>
              </div>
              <div>
                <span className="text-on-surface-variant block">WhatsApp / Phone:</span>
                <a
                  href="https://wa.me/923358020079"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:text-secondary transition-colors"
                >
                  +92 335 8020079
                </a>
              </div>
              <div>
                <span className="text-on-surface-variant block">Response Time:</span>
                <span className="text-secondary font-semibold">Within 24 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-on-surface-variant">
          <div>
            © 2026 Elvantis Global. All international wholesale rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
