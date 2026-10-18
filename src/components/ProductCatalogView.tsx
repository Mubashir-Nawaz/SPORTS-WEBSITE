'use client';

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product } from '@/data/schema';
import { ProductCard } from '@/components/ProductCard';
import { Icons } from '@/components/ui/Icons';
import { Button } from '@/components/ui/Button';

interface ProductCatalogViewProps {
  initialProducts: Product[];
}

type CategoryFilter = 'all' | 'football' | 'badminton';

export const ProductCatalogView: React.FC<ProductCatalogViewProps> = ({
  initialProducts,
}) => {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryFilter) || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(initialCategory);

  const categories: { id: CategoryFilter; label: string; tag: string }[] = [
    { id: 'all', label: 'All Equipment', tag: 'Full Catalog' },
    { id: 'football', label: 'Category 1: Football', tag: 'Match & Training' },
    { id: 'badminton', label: 'Category 2: Badminton', tag: 'Rackets & Gear' },
  ];

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      // Category match
      let matchesCategory = true;
      if (selectedCategory === 'football') {
        matchesCategory = product.category === 'football';
      } else if (selectedCategory === 'badminton') {
        matchesCategory = product.category === 'badminton';
      }

      // Search query match
      if (!matchesCategory) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const nameMatch = product.name.toLowerCase().includes(q);
      const catMatch = product.category.toLowerCase().includes(q);
      const subcatMatch = product.subcategory.toLowerCase().includes(q);
      const descMatch = product.shortDescription.toLowerCase().includes(q);
      const materialMatch = product.materials.some((m) => m.toLowerCase().includes(q));
      const specsMatch = Object.entries(product.specifications).some(
        ([k, v]) => k.toLowerCase().includes(q) || v.toLowerCase().includes(q)
      );

      return nameMatch || catMatch || subcatMatch || descMatch || materialMatch || specsMatch;
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Search and Category Control Bar */}
      <div className="bg-surface-container-lowest p-4 sm:p-6 rounded border border-outline-variant shadow-xs flex flex-col gap-5">
        {/* Search Input Bar */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
            <Icons.Search className="w-5 h-5 opacity-70" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter search: search footballs, carbon rackets, shuttlecocks, materials..."
            className="w-full h-12 pl-11 pr-10 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <Icons.Close className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Pills (Category 1, Category 2, Category 3, All) */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1 border-t border-outline-variant">
          <span className="text-xs font-mono uppercase text-on-surface-variant mr-1">
            Filter:
          </span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-mono uppercase rounded transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-primary text-on-primary font-bold shadow-xs'
                    : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Result Summary Bar */}
        <div className="flex items-center justify-between text-xs font-mono text-on-surface-variant pt-2 border-t border-outline-variant">
          <div>
            Showing <strong className="text-primary font-bold">{filteredProducts.length}</strong> of{' '}
            {initialProducts.length} products
            {searchQuery && (
              <span>
                {' '}
                matching &quot;<span className="text-primary font-bold">{searchQuery}</span>&quot;
              </span>
            )}
          </div>

          {(searchQuery || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-secondary hover:underline cursor-pointer font-bold"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-surface-container-lowest border border-outline-variant rounded flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
            <Icons.Search className="w-6 h-6" />
          </div>
          <div className="flex flex-col gap-1 max-w-md">
            <h3 className="font-headline font-bold text-lg uppercase text-primary">
              No Matching Products Found
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              We couldn&apos;t find products matching your search criteria. Try a different keyword or reset filters.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
          >
            Show All Products
          </Button>
        </div>
      )}
    </div>
  );
};
