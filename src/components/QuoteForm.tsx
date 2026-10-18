'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SimpleQuoteForm } from '@/components/SimpleQuoteForm';
import { CustomQuoteForm } from '@/components/CustomQuoteForm';

function QuoteFormTabs() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') === 'custom' ? 'custom' : 'simple';
  const [activeTab, setActiveTab] = useState<'simple' | 'custom'>(initialType);

  useEffect(() => {
    const qType = searchParams.get('type');
    if (qType === 'custom') {
      setActiveTab('custom');
    } else if (qType === 'simple' || searchParams.get('product')) {
      setActiveTab('simple');
    }
  }, [searchParams]);

  return (
    <div className="w-full flex flex-col gap-6">
      {/* 2-Option Form Switcher */}
      <div className="grid grid-cols-2 p-1 bg-surface-container-low rounded border border-outline-variant font-mono text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('simple')}
          className={`py-2.5 px-3 rounded font-bold uppercase transition-all cursor-pointer text-center ${
            activeTab === 'simple'
              ? 'bg-primary text-on-primary shadow-xs'
              : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
          }`}
        >
          Standard Wholesale Quote
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('custom')}
          className={`py-2.5 px-3 rounded font-bold uppercase transition-all cursor-pointer text-center ${
            activeTab === 'custom'
              ? 'bg-primary text-on-primary shadow-xs'
              : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
          }`}
        >
          Custom / OEM Order
        </button>
      </div>

      <div className="text-xs font-mono text-on-surface-variant -mt-2">
        {activeTab === 'simple' ? (
          <p>Request itemized wholesale pricing on catalog models (fast, under 1 minute).</p>
        ) : (
          <p>Submit private label specifications, custom logo files, and tech pack requirements.</p>
        )}
      </div>

      {/* Render Selected Form */}
      {activeTab === 'simple' ? <SimpleQuoteForm /> : <CustomQuoteForm />}
    </div>
  );
}

export function QuoteForm() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-center font-mono text-xs text-on-surface-variant">
          Loading quote form...
        </div>
      }
    >
      <QuoteFormTabs />
    </Suspense>
  );
}
