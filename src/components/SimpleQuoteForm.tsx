'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icons';

function SimpleQuoteFormContent() {
  const searchParams = useSearchParams();

  const [category, setCategory] = useState('football');
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [honeyTrap, setHoneyTrap] = useState('');

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [trackingReference, setTrackingReference] = useState('');

  // Pre-populate if query parameters exist
  useEffect(() => {
    const qProduct = searchParams.get('product');
    const qCategory = searchParams.get('category');
    if (qProduct) setProduct(qProduct);
    if (qCategory === 'badminton' || qCategory === 'football' || qCategory === 'other') {
      setCategory(qCategory);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('quoteType', 'wholesale');
      formData.append('category', category);
      formData.append('product', product);
      formData.append('quantity', quantity);
      formData.append('name', name);
      formData.append('company', company);
      formData.append('email', email);
      formData.append('country', country);
      formData.append('phone', phone);
      formData.append('notes', notes);
      formData.append('_hp_field', honeyTrap);

      const res = await fetch('/api/quote', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setErrors(result.errors || ['Failed to submit quote request. Please try again.']);
      } else {
        setTrackingReference(result.reference || '');
        setSubmitted(true);
      }
    } catch {
      setErrors(['Network error submitting quote. Please contact us directly on WhatsApp at +923358020079.']);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    const whatsappText = encodeURIComponent(
      `Hello Elvantis Global, I submitted catalog quote request ${trackingReference ? `[${trackingReference}]` : ''} for ${product} (${quantity} units).`
    );

    return (
      <div className="flex flex-col items-center text-center p-6 sm:p-8 gap-5 bg-emerald-50 dark:bg-emerald-950/30 rounded border border-emerald-200 dark:border-emerald-800">
        <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
          <Icons.Check className="w-6 h-6" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h2 className="font-headline font-bold text-xl uppercase tracking-tight text-primary">
            Wholesale Quote Request Received
          </h2>
          {trackingReference && (
            <span className="font-mono text-xs bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 px-2.5 py-1 rounded font-semibold self-center">
              Ref: {trackingReference}
            </span>
          )}
          <p className="text-sm text-on-surface-variant max-w-md mt-2">
            Thank you, <strong>{name}</strong> from <strong>{company}</strong>. We have received your catalog quote request for <strong>{product}</strong> and sent an export quotation to our export desk.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/923358020079?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#25D366] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#20ba59] transition-colors"
          >
            Chat on WhatsApp
          </a>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSubmitted(false);
              setProduct('');
              setQuantity('');
              setNotes('');
            }}
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {errors.length > 0 && (
        <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded text-red-700 dark:text-red-300 text-xs flex flex-col gap-1">
          {errors.map((err, i) => (
            <p key={i}>{err}</p>
          ))}
        </div>
      )}

      {/* Honeypot field */}
      <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
        <label htmlFor="_hp_field_simple">Leave this empty</label>
        <input
          id="_hp_field_simple"
          name="_hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeyTrap}
          onChange={(e) => setHoneyTrap(e.target.value)}
        />
      </div>

      {/* Equipment Category */}
      <div className="flex flex-col gap-1">
        <label htmlFor="simple-category" className="text-xs font-mono uppercase font-bold text-primary">
          Equipment Category <span className="text-red-500">*</span>
        </label>
        <select
          id="simple-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors cursor-pointer"
        >
          <option value="football">Football Equipment</option>
          <option value="badminton">Badminton Equipment</option>
          <option value="other">Both / Sourcing</option>
        </select>
      </div>

      {/* Product / Model */}
      <div className="flex flex-col gap-1">
        <label htmlFor="simple-product" className="text-xs font-mono uppercase font-bold text-primary">
          Catalog Product / Model <span className="text-red-500">*</span>
        </label>
        <input
          id="simple-product"
          type="text"
          required
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="e.g. Pro Match Thermal-Bonded Football or Tournament Racket"
          className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
        />
      </div>

      {/* Quantity & Country in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="simple-quantity" className="text-xs font-mono uppercase font-bold text-primary">
            Target Quantity <span className="text-red-500">*</span>
          </label>
          <input
            id="simple-quantity"
            type="text"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 100 Units (MOQ: 50 Units)"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="simple-country" className="text-xs font-mono uppercase font-bold text-primary">
            Destination Country / Port <span className="text-red-500">*</span>
          </label>
          <input
            id="simple-country"
            type="text"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. United Kingdom / Southampton"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Contact Name & Company in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="simple-name" className="text-xs font-mono uppercase font-bold text-primary">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="simple-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="simple-company" className="text-xs font-mono uppercase font-bold text-primary">
            Company / Club <span className="text-on-surface-variant font-normal">(Optional)</span>
          </label>
          <input
            id="simple-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or Club Name"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Email & Phone in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="simple-email" className="text-xs font-mono uppercase font-bold text-primary">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="simple-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="simple-phone" className="text-xs font-mono uppercase font-bold text-primary">
            WhatsApp / Phone <span className="text-on-surface-variant font-normal">(Optional)</span>
          </label>
          <input
            id="simple-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 555 123 4567"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Message / Specifications */}
      <div className="flex flex-col gap-1">
        <label htmlFor="simple-notes" className="text-xs font-mono uppercase font-bold text-primary">
          Order Instructions / Packaging Terms <span className="text-on-surface-variant font-normal">(Optional)</span>
        </label>
        <textarea
          id="simple-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Shipping terms preferred (FOB, CIF, DDP) or special packing instructions."
          className="w-full p-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors resize-y"
        />
      </div>

      {/* Privacy Notice & Submit */}
      <div className="flex flex-col gap-2 pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={loading}
          className="w-full text-center font-bold"
        >
          {loading ? 'Submitting Wholesale Quote...' : 'Submit Wholesale Quote Request →'}
        </Button>

        <p className="text-[11px] font-mono text-center text-on-surface-variant">
          By submitting, you agree to our{' '}
          <Link href="/privacy" className="underline hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          . No spam, ever.
        </p>
      </div>
    </form>
  );
}

export function SimpleQuoteForm() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-center font-mono text-xs text-on-surface-variant">
          Loading quote form...
        </div>
      }
    >
      <SimpleQuoteFormContent />
    </Suspense>
  );
}
