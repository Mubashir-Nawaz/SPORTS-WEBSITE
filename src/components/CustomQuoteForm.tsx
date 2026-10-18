'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icons';
import { isValidEmail, isValidPhone, sanitizePhoneInput } from '@/lib/validation';

const CUSTOMIZATION_OPTIONS = [
  'Club Crest / Brand Logo Silkscreen',
  'Pantone Color Matching on Panels/Frames',
  'Custom Retail Box / Polybag Barcoding',
  'Custom Tech Pack Specifications (Materials/Weights)',
  'Custom Racket Grips & Butt Cap Embossing',
];

function CustomQuoteFormContent() {
  const searchParams = useSearchParams();

  const [category, setCategory] = useState('football');
  const [product, setProduct] = useState('Custom OEM Production');
  const [quantity, setQuantity] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Club Crest / Brand Logo Silkscreen',
  ]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [honeyTrap, setHoneyTrap] = useState('');

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [trackingReference, setTrackingReference] = useState('');

  useEffect(() => {
    const qCategory = searchParams.get('category');
    if (qCategory === 'badminton' || qCategory === 'football' || qCategory === 'other') {
      setCategory(qCategory);
    }
    const qProduct = searchParams.get('product');
    if (qProduct) {
      setProduct(`Custom OEM - ${qProduct}`);
    }
  }, [searchParams]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    // Client-side validation pipeline
    const validationErrors: string[] = [];
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (!cleanEmail) {
      validationErrors.push('Corporate or business email address is required.');
    } else if (!isValidEmail(cleanEmail)) {
      validationErrors.push('Please enter a valid business email address (e.g. name@company.com).');
    }

    if (cleanPhone && !isValidPhone(cleanPhone)) {
      validationErrors.push('Phone/WhatsApp number must contain valid digits and country code (minimum 7 digits, e.g. +92 335 8020079).');
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('quoteType', 'custom');
      formData.append('category', category);
      formData.append('product', product || 'Custom OEM Specification');
      formData.append('quantity', quantity);
      formData.append('customServices', selectedServices.join(', '));
      formData.append('targetDate', targetDate);
      formData.append('name', name);
      formData.append('company', company);
      formData.append('email', cleanEmail);
      formData.append('country', country);
      formData.append('phone', cleanPhone);
      formData.append('notes', notes);
      if (file) {
        formData.append('file', file);
      }
      formData.append('_hp_field', honeyTrap);

      const res = await fetch('/api/quote', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setErrors(result.errors || ['Failed to submit custom quote request. Please try again.']);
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
      `Hello Elvantis Global, I submitted a Custom / OEM quote request ${trackingReference ? `[${trackingReference}]` : ''} for ${company} (${quantity} units).`
    );

    return (
      <div className="flex flex-col items-center text-center p-6 sm:p-8 gap-5 bg-blue-50 dark:bg-blue-950/30 rounded border border-blue-200 dark:border-blue-800">
        <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 text-[#0A559F] dark:text-[#3D8FE0] flex items-center justify-center">
          <Icons.Check className="w-6 h-6" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h2 className="font-headline font-bold text-xl uppercase tracking-tight text-primary">
            Custom OEM RFQ Received
          </h2>
          {trackingReference && (
            <span className="font-mono text-xs bg-blue-100 dark:bg-blue-900/60 text-[#0A559F] dark:text-[#85BDFC] px-2.5 py-1 rounded font-semibold self-center">
              Dossier Ref: {trackingReference}
            </span>
          )}
          <p className="text-sm text-on-surface-variant max-w-md mt-2">
            Thank you, <strong>{name}</strong> from <strong>{company}</strong>. Our custom engineering and production team in Sialkot has received your OEM specification.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/923358020079?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#25D366] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#20ba59] transition-colors"
          >
            Chat with OEM Specialist on WhatsApp
          </a>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSubmitted(false);
              setQuantity('');
              setNotes('');
              setFile(null);
            }}
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {errors.length > 0 && (
        <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded text-red-700 dark:text-red-300 text-xs flex flex-col gap-1">
          {errors.map((err, i) => (
            <p key={i}>{err}</p>
          ))}
        </div>
      )}

      {/* Honeypot field */}
      <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
        <label htmlFor="_hp_field_custom">Leave this empty</label>
        <input
          id="_hp_field_custom"
          name="_hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeyTrap}
          onChange={(e) => setHoneyTrap(e.target.value)}
        />
      </div>

      {/* OEM Category & Project Name in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="custom-category" className="text-xs font-mono uppercase font-bold text-primary">
            Custom Production Line <span className="text-red-500">*</span>
          </label>
          <select
            id="custom-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors cursor-pointer"
          >
            <option value="football">Custom Footballs (Match / Training)</option>
            <option value="badminton">Custom Badminton Rackets / Bags</option>
            <option value="other">Both Equipment Lines</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="custom-product" className="text-xs font-mono uppercase font-bold text-primary">
            Project / Model Description <span className="text-red-500">*</span>
          </label>
          <input
            id="custom-product"
            type="text"
            required
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="e.g. Club Crest Match Ball Size 5 or 3U Carbon Racket"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Quantity & Target Timeline in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="custom-quantity" className="text-xs font-mono uppercase font-bold text-primary">
            Target Batch Quantity <span className="text-red-500">*</span>
          </label>
          <input
            id="custom-quantity"
            type="text"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 250 Units (MOQ: 50 Units)"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="custom-target-date" className="text-xs font-mono uppercase font-bold text-primary">
            Target Delivery Timeline <span className="text-on-surface-variant font-normal">(Optional)</span>
          </label>
          <input
            id="custom-target-date"
            type="text"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            placeholder="e.g. Q3 Season Start / Within 60 Days"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Customization Checkboxes */}
      <div className="flex flex-col gap-2 p-3.5 bg-surface-container-low rounded border border-outline-variant">
        <span className="text-xs font-mono uppercase font-bold text-primary">
          OEM Customization Services Needed
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
          {CUSTOMIZATION_OPTIONS.map((opt) => (
            <label
              key={opt}
              className="flex items-start gap-2.5 text-xs text-on-surface-variant hover:text-primary cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selectedServices.includes(opt)}
                onChange={() => toggleService(opt)}
                className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Logo / Tech Pack File Upload */}
      <div className="flex flex-col gap-1">
        <label htmlFor="custom-file" className="text-xs font-mono uppercase font-bold text-primary">
          Attach Logo Artwork / Tech Pack <span className="text-on-surface-variant font-normal">(Optional, max 10MB)</span>
        </label>
        <input
          id="custom-file"
          type="file"
          accept=".png,.jpg,.jpeg,.pdf,.svg,.ai"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected && selected.size > 10 * 1024 * 1024) {
              setErrors(['File exceeds 10MB limit. Please attach a smaller file.']);
              e.target.value = '';
              setFile(null);
            } else {
              setFile(selected || null);
            }
          }}
          className="w-full text-xs font-mono file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-outline-variant file:text-xs file:font-semibold file:bg-surface-container-high file:text-primary hover:file:bg-surface-container cursor-pointer text-on-surface-variant"
        />
        <span className="text-[10px] font-mono text-on-surface-variant">
          Supported: PNG, JPG, PDF, SVG, AI vector (max 10MB). Protected &amp; confidential.
        </span>
      </div>

      {/* Destination Country / Port */}
      <div className="flex flex-col gap-1">
        <label htmlFor="custom-country" className="text-xs font-mono uppercase font-bold text-primary">
          Destination Country &amp; Port of Entry <span className="text-red-500">*</span>
        </label>
        <input
          id="custom-country"
          type="text"
          required
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="e.g. United Kingdom / Port of Southampton"
          className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
        />
      </div>

      {/* Contact Name & Company in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="custom-name" className="text-xs font-mono uppercase font-bold text-primary">
            Contact Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="custom-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="custom-company" className="text-xs font-mono uppercase font-bold text-primary">
            Brand / Organization / Club <span className="text-on-surface-variant font-normal">(Optional)</span>
          </label>
          <input
            id="custom-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Brand or Club Name"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Email & WhatsApp in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="custom-email" className="text-xs font-mono uppercase font-bold text-primary">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="custom-email"
            type="email"
            required
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            placeholder="name@company.com"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="custom-phone" className="text-xs font-mono uppercase font-bold text-primary">
            WhatsApp / Direct Phone <span className="text-on-surface-variant font-normal">(Numbers Only, Recommended)</span>
          </label>
          <input
            id="custom-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(sanitizePhoneInput(e.target.value))}
            placeholder="+92 335 8020079"
            className="w-full h-10 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Specifications / Tech Notes */}
      <div className="flex flex-col gap-1">
        <label htmlFor="custom-notes" className="text-xs font-mono uppercase font-bold text-primary">
          Detailed Project Notes / Pantone Codes / Sizing <span className="text-on-surface-variant font-normal">(Optional)</span>
        </label>
        <textarea
          id="custom-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Include Pantone color codes, panel textures, racket weight targets (3U/4U), or packaging requirements."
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
          {loading ? 'Submitting Custom OEM Dossier...' : 'Submit Custom OEM Request →'}
        </Button>

        <p className="text-[11px] font-mono text-center text-on-surface-variant">
          By submitting, you agree to our{' '}
          <Link href="/privacy" className="underline hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          . OEM specifications are held strictly confidential.
        </p>
      </div>
    </form>
  );
}

export function CustomQuoteForm() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-center font-mono text-xs text-on-surface-variant">
          Loading custom OEM form...
        </div>
      }
    >
      <CustomQuoteFormContent />
    </Suspense>
  );
}
