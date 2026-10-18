import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/schema';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
  const detailHref = `/${product.category}/${product.slug}`;
  const quoteHref = `/contact?product=${encodeURIComponent(product.name)}&sku=${product.id}`;

  // Get primary spec (e.g. Construction or Material or Weight)
  const primarySpec = Object.entries(product.specifications)[0];

  return (
    <article className="group flex flex-col bg-surface-container-lowest border border-outline-variant hover:border-primary rounded transition-all duration-300 overflow-hidden shadow-xs hover:shadow-md">
      {/* Product Image Viewport - Large, Prominent Presentation */}
      <Link
        href={detailHref}
        className="relative w-full aspect-square bg-slate-50 dark:bg-slate-900/60 overflow-hidden flex items-center justify-center p-2 border-b border-outline-variant"
      >
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-1 group-hover:scale-[1.06] transition-transform duration-300 ease-out"
        />
        <div className="absolute top-3 left-3 z-10">
          <span className="px-2.5 py-1 text-[11px] font-mono uppercase font-semibold bg-primary text-on-primary rounded shadow-xs">
            {product.subcategory}
          </span>
        </div>
      </Link>

      {/* Content Enclosure - Clean, Uncluttered, High Taste */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <Link href={detailHref} className="group-hover:text-secondary transition-colors">
            <h3 className="font-headline font-bold text-base sm:text-lg uppercase text-primary tracking-tight leading-snug line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {primarySpec && (
            <p className="text-xs font-mono text-on-surface-variant truncate">
              <span className="opacity-70">{primarySpec[0]}:</span>{' '}
              <span className="font-medium text-primary">{primarySpec[1]}</span>
            </p>
          )}
        </div>

        {/* Footer: Confirmed MOQ & Direct Actions */}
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
};
