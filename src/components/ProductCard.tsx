import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/schema';
import { Button } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
  const detailHref = `/${product.category}/${product.slug}`;
  const quoteHref = `/contact?product=${encodeURIComponent(product.name)}&sku=${product.id}`;

  // Extract up to 2 key specifications for concise card display
  const keySpecs = Object.entries(product.specifications).slice(0, 2);

  return (
    <article className="group flex flex-col bg-surface-container-lowest border border-outline-variant hover:border-primary rounded transition-all duration-200 overflow-hidden shadow-xs hover:shadow-md">
      {/* Product Image Viewport */}
      <Link href={detailHref} className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden block">
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2.5 left-2.5">
          <span className="px-2 py-0.5 text-[11px] font-mono uppercase font-semibold bg-primary text-on-primary rounded">
            {product.subcategory}
          </span>
        </div>
      </Link>

      {/* Content Enclosure */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link href={detailHref} className="group-hover:text-secondary transition-colors">
            <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary tracking-tight leading-snug line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>

          {/* Quick Specifications */}
          {keySpecs.length > 0 && (
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-1 text-[11px] font-mono text-slate-600">
              {keySpecs.map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-slate-400 uppercase">{key}:</span>
                  <span className="font-medium text-slate-800 text-right truncate max-w-[150px]">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer: MOQ & Direct CTAs */}
        <div className="pt-3 border-t border-outline-variant flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-on-surface-variant uppercase">MOQ:</span>
            <Placeholder label="CONFIRM MOQ" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button href={detailHref} variant="outline" size="sm" className="w-full text-center">
              View Specs
            </Button>
            <Button href={quoteHref} variant="primary" size="sm" className="w-full text-center">
              Quote
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
