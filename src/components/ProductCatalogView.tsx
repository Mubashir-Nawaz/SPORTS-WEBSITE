'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product } from '@/data/schema';
import { ProductCard } from '@/components/ProductCard';
import { Icons } from '@/components/ui/Icons';
import { Button } from '@/components/ui/Button';

interface ProductCatalogViewProps {
  initialProducts: Product[];
}

type CategoryFilter = 'all' | 'football' | 'badminton';

function CatalogContent({ initialProducts }: ProductCatalogViewProps) {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryFilter) || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(initialCategory);

  const categories: { id: CategoryFilter; label: string; count: number }[] = useMemo(() => [
    { id: 'all', label: 'All Equipment', count: initialProducts.length },
    { id: 'football', label: 'Footballs', count: initialProducts.filter((p) => p.category === 'football').length },
    { id: 'badminton', label: 'Badminton', count: initialProducts.filter((p) => p.category === 'badminton').length },
  ], [initialProducts]);

  // Smart multi-token and plural-aware search matching
  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      // 1. Category filter
      if (selectedCategory === 'football' && product.category !== 'football') return false;
      if (selectedCategory === 'badminton' && product.category !== 'badminton') return false;

      // 2. Query filter
      if (!searchQuery.trim()) return true;

      const rawTokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      if (rawTokens.length === 0) return true;

      const searchableText = [
        product.name,
        product.category,
        product.subcategory,
        product.shortDescription,
        product.description,
        ...product.materials,
        ...product.colors,
        ...product.customizationOptions,
        ...Object.entries(product.specifications).flatMap(([k, v]) => [k, v]),
      ]
        .join(' ')
        .toLowerCase();

      return rawTokens.every((token) => {
        // Direct substring
        if (searchableText.includes(token)) return true;

        // Plural / singular normalization
        let singular = token;
        if (token.endsWith('es') && token.length > 4) {
          singular = token.slice(0, -2);
        } else if (token.endsWith('s') && token.length > 3) {
          singular = token.slice(0, -1);
        }
        if (searchableText.includes(singular)) return true;

        // Common sports synonyms
        if (token === 'soccer' && searchableText.includes('football')) return true;
        if (token === 'racquet' && searchableText.includes('racket')) return true;
        if (token === 'custom' && (product.customizationOptions.length > 0 || searchableText.includes('oem'))) return true;
        if (token === 'oem' && (product.customizationOptions.length > 0 || searchableText.includes('custom'))) return true;

        return false;
      });
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="w-full flex flex-col gap-6 sm:gap-8">
      {/* Search and Category Control Bar */}
      <div className="bg-surface-container-lowest p-4 sm:p-5 rounded border border-outline-variant shadow-xs flex flex-col gap-4">
        {/* Search Input Bar */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
            <Icons.Search className="w-4 h-4 sm:w-5 sm:h-5 opacity-70" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search footballs, carbon rackets, specs..."
            className="w-full h-11 sm:h-12 pl-10 sm:pl-11 pr-10 bg-surface-container-low border border-outline-variant rounded font-body text-xs sm:text-sm text-primary placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <Icons.Close className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Tabs & Result Counter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-outline-variant">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 text-xs font-mono uppercase rounded transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-primary text-on-primary font-bold shadow-xs'
                      : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-on-surface-variant">
            <span>
              Showing <strong className="text-primary font-bold">{filteredProducts.length}</strong> of{' '}
              {initialProducts.length} models
              {searchQuery && (
                <span>
                  {' '}
                  for &quot;<span className="text-primary font-bold">{searchQuery}</span>&quot;
                </span>
              )}
            </span>

            {(searchQuery || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-secondary hover:underline font-semibold cursor-pointer shrink-0"
              >
                Reset ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-surface-container-lowest border border-outline-variant rounded p-10 text-center flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
            <Icons.Search className="w-6 h-6" />
          </div>
          <div className="flex flex-col gap-1 max-w-md">
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              No Equipment Matches Found
            </h3>
            <p className="text-xs text-on-surface-variant">
              We couldn&apos;t find products matching your search criteria. Try a different keyword or reset filters.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleClearFilters}
          >
            Show All Equipment
          </Button>
        </div>
      )}
    </div>
  );
}

export const ProductCatalogView: React.FC<ProductCatalogViewProps> = (props) => {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center font-mono text-xs text-on-surface-variant">
          Loading equipment catalog...
        </div>
      }
    >
      <CatalogContent {...props} />
    </Suspense>
  );
};
