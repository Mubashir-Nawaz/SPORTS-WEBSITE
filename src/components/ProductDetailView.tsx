'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/schema';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Placeholder } from '@/components/ui/Placeholder';
import { ProductCard } from '@/components/ProductCard';
import { ProductJsonLd } from '@/components/seo/JsonLd';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const activeImage = product.images[selectedImageIndex] || product.images[0];
  const quoteUrl = `/contact?product=${encodeURIComponent(product.name)}&sku=${product.id}&category=${product.category}`;

  return (
    <div className="w-full flex flex-col">
      <ProductJsonLd product={product} />
      {/* Top Breadcrumbs & SKU Bar */}
      <section className="w-full bg-surface-container-low border-b border-outline-variant py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <nav className="flex items-center gap-2 uppercase text-on-surface-variant flex-wrap">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/${product.category}`} className="hover:text-primary transition-colors capitalize">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-primary font-semibold truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 bg-surface-container-lowest px-2.5 py-1 rounded border border-outline-variant">
              <span className="text-slate-400">SKU:</span>
              <span className="font-bold text-primary">{product.id.toUpperCase()}</span>
            </div>
            <Badge variant="emerald">FACTORY DIRECT</Badge>
          </div>
        </div>
      </section>

      {/* Main Commercial Product Overview */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Gallery (7 Cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Primary Viewport */}
            <div className="relative w-full aspect-square sm:aspect-[4/3] bg-surface-container-lowest border border-outline-variant rounded overflow-hidden shadow-xs flex items-center justify-center">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain p-4 transition-all duration-300"
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                <span className="px-2.5 py-1 text-xs font-mono uppercase font-bold bg-primary text-on-primary rounded">
                  {product.subcategory}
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
                    className={`relative aspect-square rounded overflow-hidden border transition-all cursor-pointer bg-surface-container-lowest ${
                      selectedImageIndex === idx
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-outline-variant hover:border-slate-400 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="120px"
                      className="object-cover p-1"
                    />
                  </button>
                ))}
              </div>
            )}

            {activeImage.caption && (
              <div className="text-xs font-mono text-on-surface-variant flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded">
                <span className="text-secondary font-bold">•</span>
                <span>{activeImage.caption}</span>
              </div>
            )}
          </div>

          {/* Right Column: Commercial Specifications & Ordering Block (5 Cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <div className="text-xs font-mono text-secondary uppercase font-bold tracking-wider mb-1">
                {product.category.toUpperCase()} • {product.subcategory.toUpperCase()}
              </div>
              <h1 className="font-headline font-bold text-2xl sm:text-3xl uppercase tracking-tight text-primary leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-on-surface-variant mt-3 leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Order Terms Quick Grid */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-surface-container-low rounded border border-outline-variant font-mono text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Minimum Order</span>
                <span className="font-bold text-primary"><Placeholder label="CONFIRM MOQ" /></span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Batch Lead Time</span>
                <span className="font-bold text-primary">{product.leadTime || <Placeholder label="CONFIRM LEAD TIME" />}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Export Incoterms</span>
                <span className="font-bold text-primary">FOB, CIF, DDP</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Sample Availability</span>
                <span className="font-bold text-secondary">Upon Formal Inquiry</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button href={quoteUrl} variant="primary" size="lg" className="w-full text-center">
                Request a Quote for this Item →
              </Button>
            </div>

            {/* Specifications Matrix Table */}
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
                        <td className="py-2.5 px-3 text-slate-500 font-medium uppercase border-r border-outline-variant/60 w-1/2">
                          {key}
                        </td>
                        <td className="py-2.5 px-3 text-slate-900 font-bold w-1/2">
                          {val.includes('[CONFIRM') ? (
                            <Placeholder label={val.replace(/\[|\]/g, '')} />
                          ) : (
                            val
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Materials & Colors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex flex-col gap-1.5 p-3 bg-surface-container-lowest border border-outline-variant rounded">
                <span className="font-mono text-slate-400 uppercase font-semibold text-[10px]">Confirmed Materials</span>
                <ul className="flex flex-col gap-1 text-on-surface font-medium">
                  {product.materials.map((m) => (
                    <li key={m} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-1.5 p-3 bg-surface-container-lowest border border-outline-variant rounded">
                <span className="font-mono text-slate-400 uppercase font-semibold text-[10px]">Colorways &amp; Finish</span>
                <ul className="flex flex-col gap-1 text-on-surface font-medium">
                  {product.colors.map((c) => (
                    <li key={c} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* OEM Customization Options */}
            <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-2">
              <span className="font-headline font-bold text-xs uppercase text-secondary tracking-wider">
                Custom OEM &amp; Private Label Options
              </span>
              <ul className="grid grid-cols-1 gap-1.5 text-xs text-on-surface">
                {product.customizationOptions.map((opt) => (
                  <li key={opt} className="flex items-start gap-2">
                    <span className="text-secondary font-bold">✓</span>
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Export Packaging Deep Dive */}
      <section className="w-full bg-surface-container-lowest border-y border-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-primary">
              Detailed Product Description
            </h3>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-primary">
              Wholesale Packaging &amp; Shipping
            </h3>
            <ul className="flex flex-col gap-2 text-xs sm:text-sm text-on-surface-variant font-mono">
              {product.packagingOptions.map((pkg) => (
                <li key={pkg} className="p-2.5 bg-surface-container-low rounded border border-outline-variant flex items-center gap-2">
                  <span className="text-primary font-bold">📦</span>
                  <span>{pkg}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ Section (Rendered only when FAQs exist) */}
      {product.faq && product.faq.length > 0 && (
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-3xl flex flex-col gap-6">
            <h3 className="font-headline font-bold text-xl uppercase tracking-tight text-primary pb-2 border-b border-outline-variant">
              Commercial FAQ for this Item
            </h3>
            <div className="flex flex-col gap-4">
              {product.faq.map((item) => (
                <div key={item.q} className="p-4 bg-surface-container-lowest border border-outline-variant rounded flex flex-col gap-1.5">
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
    </div>
  );
};
