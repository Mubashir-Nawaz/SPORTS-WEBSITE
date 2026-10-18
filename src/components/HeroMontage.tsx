'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

const heroSlides = [
  {
    src: '/images/products/football/speedshell-textured-match-ball.png',
    alt: 'Thermal-bonded seamless match football',
    caption: 'Thermal-Bonded Match Footballs • Sialkot Export Origin',
  },
  {
    src: '/images/products/badminton/nanoflare-carbon-racket-yellow.png',
    alt: 'Carbon graphite badminton racket',
    caption: 'High-Modulus Carbon Graphite Badminton Rackets',
  },
  {
    src: '/images/products/football/star-panel-match-football-white-red.png',
    alt: 'Star-panel competition match football',
    caption: 'Star-Panel Competition Match Balls',
  },
  {
    src: '/images/products/badminton/tournament-carbon-rackets-multi.png',
    alt: 'Badminton racket series with protective packaging',
    caption: 'Wholesale Badminton Rackets & Custom Packaging',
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
    <section className="relative w-full min-h-[460px] sm:min-h-[500px] lg:h-[540px] bg-slate-950 overflow-hidden flex items-center border-b border-outline-variant">
      {/* Background Slideshow */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-65 scale-105' : 'opacity-0 scale-100'
          } motion-reduce:transition-none`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center filter contrast-105"
          />
        </div>
      ))}

      {/* Cinematic Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/40" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col justify-center gap-5 sm:gap-6">
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded text-[#3D8FE0] font-mono text-xs uppercase tracking-widest self-start">
          <span className="w-2 h-2 rounded-full bg-[#3D8FE0] animate-pulse" />
          <span>Elvantis Global • Export Supplier</span>
        </div>

        {/* Main Headline & Tagline */}
        <div className="flex flex-col gap-2 max-w-4xl">
          <h1 className="font-headline font-bold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[1.1]">
            Elvantis Global
          </h1>
          <p className="font-headline text-lg sm:text-2xl text-[#3D8FE0] font-medium tracking-tight uppercase">
            Sports Equipment Supplier
          </p>
        </div>

        {/* Value Proposition */}
        <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
          B2B wholesale export supplier of match footballs and carbon graphite badminton equipment for sporting brands, clubs, academies, and international distributors.
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button
            href="/contact"
            variant="white"
            size="lg"
            className="shadow-lg hover:shadow-xl transition-all font-bold"
          >
            Request a Quote →
          </Button>
          <Button
            href="/products"
            variant="outline"
            size="lg"
            className="bg-transparent border-white/60 text-white hover:bg-white/10"
          >
            Explore Catalog
          </Button>
        </div>
      </div>
    </section>
  );
};
