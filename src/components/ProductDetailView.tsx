'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/schema';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProductCard } from '@/components/ProductCard';
import { ProductJsonLd, BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd';
import { Icons } from '@/components/ui/Icons';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const activeImage = product.images[selectedImageIndex] || product.images[0];
  const quoteUrl = `/contact?product=${encodeURIComponent(product.name)}&sku=${product.id}&category=${product.category}`;

  useEffect(() => {
    if (!isModalOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
      if (e.key === 'ArrowRight' && product.images.length > 1) {
        setSelectedImageIndex((prev) => (prev + 1) % product.images.length);
      }
      if (e.key === 'ArrowLeft' && product.images.length > 1) {
        setSelectedImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, product.images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
  };

  const handleMouseEnter = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    setIsZoomed(true);
  };
  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomPos({ x: 50, y: 50 });
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: product.category === 'football' ? 'Football' : 'Badminton', url: `/${product.category}` },
    { name: product.name, url: `/${product.category}/${product.slug}` },
  ];

  return (
    <div className="w-full flex flex-col">
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd items={breadcrumbs} />
      {product.faq && product.faq.length > 0 && <FAQJsonLd faq={product.faq} />}

      {/* Top SKU & Category Bar */}
      <section className="w-full bg-surface-container-low border-b border-outline-variant py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs font-mono">
          <Link
            href={`/${product.category}`}
            className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1.5 uppercase font-medium"
          >
            <Icons.ArrowRight className="w-3.5 h-3.5 rotate-180" />
            <span>Back to {product.category}</span>
          </Link>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 bg-surface-container-lowest px-2.5 py-1 rounded border border-outline-variant">
              <span className="opacity-70">SKU:</span>
              <span className="font-bold text-primary">{product.id.toUpperCase()}</span>
            </div>
            {product.confidence === 'verified' && (
              <Badge variant="emerald">VERIFIED SPEC</Badge>
            )}
          </div>
        </div>
      </section>

      {/* Main Product Overview */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Gallery with Cursor-Tracking Interactive Hover Zoom */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              className="relative w-full aspect-square bg-surface-container-lowest border border-outline-variant rounded overflow-hidden shadow-xs flex items-center justify-center p-2 sm:p-4 cursor-pointer sm:cursor-crosshair select-none"
              onClick={() => setIsModalOpen(true)}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsModalOpen(true);
                }
              }}
              aria-label="Inspect product image full size"
            >
              <div
                className="relative w-full h-full transition-transform duration-100 ease-out will-change-transform flex items-center justify-center"
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transform: isZoomed ? 'scale(2.2)' : 'scale(1)',
                }}
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain p-2 pointer-events-none select-none"
                />
              </div>

              <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <span className="px-2.5 py-1 text-xs font-mono uppercase font-bold bg-primary text-on-primary rounded shadow-xs">
                  {product.subcategory}
                </span>
              </div>

              {/* Responsive Zoom & Inspect Badges */}
              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
                {/* Desktop hover badge */}
                <div
                  className={`hidden sm:flex items-center gap-1.5 bg-surface-container-lowest/90 backdrop-blur-xs px-2.5 py-1 rounded border border-outline-variant text-[11px] font-mono text-on-surface-variant pointer-events-none transition-opacity ${
                    isZoomed ? 'opacity-40' : 'opacity-90'
                  }`}
                >
                  <Icons.ZoomIn className="w-3.5 h-3.5" />
                  <span>{isZoomed ? 'Move cursor to inspect details' : 'Hover to zoom • Click to expand'}</span>
                </div>

                {/* Mobile tap badge */}
                <span className="sm:hidden flex items-center gap-1.5 bg-primary text-on-primary px-3 py-1.5 rounded shadow-sm text-xs font-mono font-semibold">
                  <Icons.ZoomIn className="w-3.5 h-3.5" />
                  <span>Tap to expand</span>
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative aspect-square rounded overflow-hidden border transition-all cursor-pointer bg-surface-container-lowest p-1 ${selectedImageIndex === idx
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-outline-variant hover:border-slate-400 opacity-70 hover:opacity-100'
                      }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="120px"
                      className="object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Key Details & Purchasing Parameters */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono text-secondary uppercase font-bold tracking-wider">
                {product.category.toUpperCase()} • {product.subcategory.toUpperCase()}
              </span>
              <h1 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary leading-tight mt-1">
                {product.name}
              </h1>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Quick Order Parameters */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-surface-container-low rounded border border-outline-variant font-mono text-xs">
              <div>
                <span className="opacity-70 block text-[10px] uppercase">MOQ</span>
                <span className="font-bold text-secondary text-sm">50 Units</span>
              </div>
              <div>
                <span className="opacity-70 block text-[10px] uppercase">Lead Time</span>
                <span className="font-bold text-primary">{product.leadTime || 'Available upon Quote'}</span>
              </div>
              <div>
                <span className="opacity-70 block text-[10px] uppercase">Shipping Terms</span>
                <span className="font-bold text-primary">FOB, CIF, DDP</span>
              </div>
              <div>
                <span className="opacity-70 block text-[10px] uppercase">Origin</span>
                <span className="font-bold text-primary">Sialkot, PK</span>
              </div>
            </div>

            {/* Primary Action Button */}
            <Button href={quoteUrl} variant="primary" size="lg" className="w-full text-center font-bold">
              Request a Quote for this Item →
            </Button>

            {/* Specifications Matrix */}
            <div className="flex flex-col gap-2">
              <h3 className="font-headline font-bold text-xs uppercase tracking-wider text-primary border-b border-outline-variant pb-2">
                Technical Specifications
              </h3>
              <div className="border border-outline-variant rounded overflow-hidden">
                <table className="w-full text-xs font-mono text-left">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, val], idx) => (
                      <tr
                        key={key}
                        className={idx % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-surface-container-low'}
                      >
                        <td className="py-2 px-3 opacity-70 font-medium uppercase border-r border-outline-variant/60 w-1/2">
                          {key}
                        </td>
                        <td className="py-2 px-3 text-primary font-bold w-1/2">
                          {val}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Confirmed Materials & Options */}
            <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-3 text-xs">
              <div>
                <span className="font-mono opacity-70 uppercase font-semibold text-[10px] block mb-1">
                  Materials
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.materials.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant font-medium"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-mono opacity-70 uppercase font-semibold text-[10px] block mb-1">
                  Custom Options
                </span>
                <ul className="flex flex-col gap-1 text-on-surface">
                  {product.customizationOptions.map((opt) => (
                    <li key={opt} className="flex items-center gap-1.5">
                      <Icons.Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packaging & Shipping Strip */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-headline font-bold text-base uppercase text-primary">
              Wholesale Packaging
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
              Reinforced export cartons and individual protective polybags/bags.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {product.packagingOptions.map((pkg) => (
              <span
                key={pkg}
                className="px-3 py-1.5 bg-surface-container-low rounded border border-outline-variant flex items-center gap-2"
              >
                <Icons.Package className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{pkg}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (If Present) */}
      {product.faq && product.faq.length > 0 && (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="max-w-3xl flex flex-col gap-4">
            <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-primary pb-2 border-b border-outline-variant">
              Frequently Asked Questions
            </h3>
            <div className="flex flex-col gap-3">
              {product.faq.map((item) => (
                <div key={item.q} className="p-4 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-1">
                  <h4 className="font-headline font-bold text-sm uppercase text-primary">
                    {item.q}
                  </h4>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-outline-variant">
          <div className="flex items-center justify-between pb-4 border-b border-outline-variant mb-6">
            <h3 className="font-headline font-bold text-xl uppercase tracking-tight text-primary">
              Related {product.category.toUpperCase()} Equipment
            </h3>
            <Link
              href={`/${product.category}`}
              className="text-xs sm:text-sm font-headline font-semibold text-primary hover:underline uppercase"
            >
              View Category →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Modal for Ultra-Smooth Inspection (Desktop & Mobile) */}
{
  isModalOpen && (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
      onClick={() => setIsModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen image inspector"
    >
      {/* Modal Header */}
      <div
        className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4 text-white pb-3 border-b border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="font-headline font-bold text-sm sm:text-base uppercase tracking-tight text-white">
            {product.name}
          </span>
          <span className="text-xs font-mono text-slate-400 bg-white/10 px-2 py-0.5 rounded">
            {selectedImageIndex + 1} / {product.images.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close fullscreen view"
        >
          <Icons.Close className="w-5 h-5" />
        </button>
      </div>

      {/* Modal Main Image Stage */}
      <div
        className="relative flex-1 w-full max-w-5xl mx-auto my-3 sm:my-6 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Previous Button */}
        {product.images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              setSelectedImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
            }
            className="absolute left-2 sm:left-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
            aria-label="Previous image"
          >
            <Icons.ArrowRight className="w-5 h-5 rotate-180" />
          </button>
        )}

        {/* Center High-Resolution Image */}
        <div className="relative w-full h-full max-h-[75vh] flex items-center justify-center select-none">
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="100vw"
            priority
            className="object-contain p-2"
          />
        </div>

        {/* Next Button */}
        {product.images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              setSelectedImageIndex((prev) => (prev + 1) % product.images.length)
            }
            className="absolute right-2 sm:right-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
            aria-label="Next image"
          >
            <Icons.ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Modal Footer: Thumbnails and Caption */}
      <div
        className="w-full max-w-4xl mx-auto flex flex-col items-center gap-3 pt-2"
        onClick={(e) => e.stopPropagation()}
      >
        {product.images.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto p-1 max-w-full">
            {product.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded overflow-hidden border-2 transition-all shrink-0 cursor-pointer bg-slate-900 ${selectedImageIndex === idx
                    ? 'border-[#3D8FE0] scale-105'
                    : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
              >
                <Image src={img.src} alt={img.alt} fill sizes="64px" className="object-contain p-1" />
              </button>
            ))}
          </div>
        )}
        <p className="text-xs font-mono text-slate-400 text-center">
          {activeImage.alt}
        </p>
      </div>
    </div>
  )
}
    </div >
  );
};
