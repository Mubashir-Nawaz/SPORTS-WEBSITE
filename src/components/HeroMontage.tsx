'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

const heroSlides = [
  {
    src: '/images/products/football/speedshell-textured-match-ball.jpg',
    alt: 'Thermal-bonded seamless match football',
    caption: 'Thermal-Bonded Match Footballs • Sialkot Export Origin',
  },
  {
    src: '/images/products/badminton/nanoflare-carbon-racket-yellow.jpg',
    alt: 'Carbon graphite badminton racket',
    caption: 'High-Modulus Carbon Badminton Rackets',
  },
  {
    src: '/images/products/football/star-panel-match-football-white-red.jpg',
    alt: 'Star-panel competition match football',
    caption: 'Star-Panel Competition Match Balls',
  },
  {
    src: '/images/products/badminton/tournament-carbon-rackets-multi.jpg',
    alt: 'Badminton racket series with protective packaging',
    caption: 'Wholesale Badminton Rackets & Custom Packaging',
  },
];

export const HeroMontage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <section className="relative w-full min-h-[520px] lg:h-[580px] bg-slate-950 overflow-hidden flex items-center border-b border-outline-variant">
      {/* Background Slideshow */}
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

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/50" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col justify-center gap-5">
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded text-emerald-400 font-mono text-xs uppercase tracking-widest self-start">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Elvantis Global • Export Supplier</span>
        </div>

        {/* Main Headline & Tagline */}
        <div className="flex flex-col gap-2 max-w-4xl">
          <h1 className="font-headline font-bold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[1.1]">
            Elvantis Global
          </h1>
          <p className="font-headline text-lg sm:text-2xl text-emerald-400 font-medium tracking-tight">
            Premium Footballs &amp; Badmintons
          </p>
        </div>

        {/* Value Proposition */}
        <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
          B2B wholesale export supplier of match footballs and carbon graphite badminton equipment for sporting brands, clubs, academies, and international distributors.
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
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

        {/* Trade Parameters Ribbon */}
        <div className="pt-5 border-t border-white/20 flex flex-wrap gap-x-6 gap-y-2 text-slate-300 font-mono text-xs">
          <span>• MOQ: <strong className="text-emerald-400 font-bold">2 Units</strong></span>
          <span>• Terms: FOB, CIF, DDP</span>
          <span>• Origin: Sialkot, Pakistan</span>
          <span>• Export Ports: Karachi / Sialkot Dry Port</span>
        </div>

        {/* Slide Indicators & Pause Toggle */}
        <div className="flex items-center gap-3 pt-1">
          <div className="flex items-center gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-400 ${
                  currentSlide === i ? 'w-8 bg-emerald-400' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-[11px] font-mono text-slate-400 hover:text-white px-2 py-0.5 rounded bg-white/5 border border-white/10 cursor-pointer"
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>

          <span className="text-[11px] font-mono text-slate-400 ml-1 truncate hidden sm:inline max-w-md">
            {heroSlides[currentSlide].caption}
          </span>
        </div>
      </div>
    </section>
  );
};
