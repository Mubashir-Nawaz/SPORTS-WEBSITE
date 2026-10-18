'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/schema';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icons';

interface ProductSwipeReelProps {
  products: Product[];
}

export const ProductSwipeReel: React.FC<ProductSwipeReelProps> = ({ products }) => {
  const reelRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    if (!reelRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = reelRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    // Calculate approximate active card
    const cardWidth = 320; // approximate card width + gap
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(index, 0), products.length - 1));
  };

  useEffect(() => {
    checkScroll();
    const current = reelRef.current;
    if (current) {
      current.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
    }
    return () => {
      if (current) {
        current.removeEventListener('scroll', checkScroll);
      }
      window.removeEventListener('resize', checkScroll);
    };
  }, [products]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!reelRef.current) return;
    const card = reelRef.current.querySelector('article');
    const scrollAmount = card ? card.offsetWidth + 24 : 340;
    reelRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header Bar with Counter & Arrow Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-outline-variant">
        <div>
          <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
            FEATURED TOP 6 MODELS
          </span>
          <h2 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary mt-1">
            Top Export Models
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
            Swipe or use controls to browse our high-demand match footballs and carbon racket series.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Position Indicator */}
          <div className="text-xs font-mono text-on-surface-variant px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant">
            <span className="font-bold text-primary">{activeIndex + 1}</span>
            <span className="opacity-50"> / </span>
            <span>{products.length}</span>
          </div>

          {/* Navigation Arrow Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              disabled={!canScrollLeft}
              aria-label="Previous product"
              className={`w-9 h-9 rounded flex items-center justify-center border transition-all cursor-pointer ${canScrollLeft
                  ? 'bg-surface-container-lowest border-outline-variant text-primary hover:border-primary hover:bg-surface-container-low'
                  : 'bg-surface-container-low border-outline-variant/50 text-on-surface-variant/40 cursor-not-allowed'
                }`}
            >
              <Icons.ArrowRight className="w-4 h-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              disabled={!canScrollRight}
              aria-label="Next product"
              className={`w-9 h-9 rounded flex items-center justify-center border transition-all cursor-pointer ${canScrollRight
                  ? 'bg-surface-container-lowest border-outline-variant text-primary hover:border-primary hover:bg-surface-container-low'
                  : 'bg-surface-container-low border-outline-variant/50 text-on-surface-variant/40 cursor-not-allowed'
                }`}
            >
              <Icons.ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable Reel Track */}
      <div
        ref={reelRef}
        className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth no-scrollbar focus:outline-none"
        tabIndex={0}
        aria-label="Top 6 export products reel"
      >
        {products.map((product, idx) => {
          const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
          const detailHref = `/${product.category}/${product.slug}`;
          const quoteHref = `/contact?product=${encodeURIComponent(product.name)}&sku=${product.id}`;
          const primarySpec = Object.entries(product.specifications)[0];

          return (
            <article
              key={product.id}
              className="snap-start shrink-0 w-[290px] sm:w-[330px] lg:w-[360px] flex flex-col bg-surface-container-lowest border border-outline-variant hover:border-primary rounded transition-all duration-300 overflow-hidden shadow-xs hover:shadow-lg group"
            >
              {/* Product Image Stage */}
              <Link
                href={detailHref}
                className="relative w-full aspect-square bg-slate-50 dark:bg-slate-900/60 overflow-hidden flex items-center justify-center p-4 border-b border-outline-variant"
              >
                <Image
                  src={primaryImage.src}
                  alt={primaryImage.alt}
                  fill
                  sizes="(max-width: 640px) 290px, 360px"
                  className="object-contain p-2 group-hover:scale-[1.08] transition-transform duration-300 ease-out"
                />
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                  <span className="px-2.5 py-1 text-[11px] font-mono uppercase font-bold bg-primary text-on-primary rounded shadow-xs">
                    {product.subcategory}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase font-bold bg-secondary/90 text-on-secondary rounded shadow-xs">
                    Top Model
                  </span>
                </div>
              </Link>

              {/* Content Details */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
                    <span className="uppercase text-secondary font-bold">{product.category}</span>
                    <span className="opacity-70 font-semibold">{product.id.toUpperCase()}</span>
                  </div>
                  <Link href={detailHref} className="group-hover:text-secondary transition-colors">
                    <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary tracking-tight leading-snug line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {primarySpec && (
                    <div className="mt-2 text-xs font-mono bg-surface-container-low px-2.5 py-1.5 rounded border border-outline-variant truncate">
                      <span className="opacity-70">{primarySpec[0]}:</span>{' '}
                      <span className="font-medium text-primary">{primarySpec[1]}</span>
                    </div>
                  )}
                </div>

                {/* Card Footer: MOQ & Action Buttons */}
                <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                  <div className="text-xs font-mono">
                    <span className="opacity-60 block text-[10px] uppercase">MOQ</span>
                    <span className="font-bold text-secondary">{product.minimumOrderQuantity || '50 Units'}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button href={detailHref} variant="outline" size="sm">
                      Specs
                    </Button>
                    <Button href={quoteHref} variant="primary" size="sm">
                      Quote
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
