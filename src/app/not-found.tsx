import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md mx-auto text-center flex flex-col items-center gap-5">
        <span className="font-mono text-xs px-3 py-1 rounded bg-surface-container-low border border-outline-variant text-on-surface-variant font-bold uppercase">
          Error 404
        </span>
        <h1 className="font-headline font-bold text-3xl sm:text-4xl uppercase tracking-tight text-primary">
          Page Not Found
        </h1>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          The product or page you are looking for does not exist or has been relocated.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button href="/" variant="primary" size="md">
            Return to Home
          </Button>
          <Button href="/products" variant="outline" size="md">
            Browse Catalog
          </Button>
        </div>
      </div>
    </div>
  );
}
