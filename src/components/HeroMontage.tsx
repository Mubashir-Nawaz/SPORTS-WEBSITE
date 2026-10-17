'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';

const heroSlides = [
  {
    src: '/images/products/football/speedshell-textured-match-ball.jpg',
    alt: 'High-density macro texture of thermal-bonded seamless match football',
    caption: 'Thermal-Bonded Match Footballs • Sialkot Export Origin',
  },
  {
    src: '/images/products/badminton/nanoflare-carbon-racket-yellow.jpg',
    alt: 'Tournament carbon graphite badminton racket frame and slim aerodynamic shaft',
    caption: 'High-Modulus Carbon Rackets • Tournament Specification',
  },
  {
    src: '/images/products/football/star-panel-match-football-white-red.jpg',
    alt: 'Star-panel competition match football ready for wholesale allocation',
    caption: 'Star-Panel Interlocking Competition Match Balls',
  },
  {
    src: '/images/products/badminton/tournament-carbon-rackets-multi.jpg',
    alt: 'Competition badminton racket series with protective packaging',
    caption: 'B2B Wholesale Racket Allocation & Custom Bag Packaging',
  },
];

export const HeroMontage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[560px] lg:h-[620px] bg-slate-950 overflow-hidden flex items-center border-b border-outline-variant">
      {/* Background Slideshow using real product photography */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-40 scale-105' : 'opacity-0 scale-100'
          } motion-reduce:transition-none`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center filter contrast-110"
          />
        </div>
      ))}

      {/* Cinematic Industrial Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/50" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col justify-center gap-6">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed/15 border border-secondary-fixed/30 rounded text-secondary-fixed font-mono text-xs uppercase tracking-widest self-start">
          <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></span>
          <span>DIRECT FACTORY SOURCING • GLOBAL WHOLESALE EXPORT</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-headline font-bold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight max-w-4xl leading-[1.1]">
          Football &amp; Badminton Equipment for Global Wholesale Buyers
        </h1>

        {/* Value Proposition */}
        <p className="text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed">
          Direct-from-supplier production of thermal-bonded match footballs, high-modulus carbon badminton rackets, and tournament shuttlecocks for international distributors, clubs, academies, and sports retail brands.
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="bg-white text-black hover:bg-slate-100 font-bold"
          >
            Request a Quote →
          </Button>
          <Button
            href="/products"
            variant="outline"
            size="lg"
            className="bg-transparent border-white/70 text-white hover:bg-white/10"
          >
            Explore Full Catalog
          </Button>
        </div>

        {/* Trade Parameters Ribbon */}
        <div className="pt-6 border-t border-white/20 flex flex-wrap gap-x-8 gap-y-2 text-slate-300 font-mono text-xs">
          <span>• MOQ: <Placeholder label="CONFIRM MOQ" /></span>
          <span>• Incoterms: FOB, CIF, DDP</span>
          <span>• Pre-Shipment Inspection Friendly</span>
          <span className="hidden md:inline">• Export Ports: Karachi / Sialkot Dry Port</span>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center gap-2 pt-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                currentSlide === i ? 'w-8 bg-secondary-fixed' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
          <span className="text-[11px] font-mono text-slate-400 ml-2 truncate max-w-xs sm:max-w-md">
            {heroSlides[currentSlide].caption}
          </span>
        </div>
      </div>
    </section>
  );
};
