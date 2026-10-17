'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';

function QuoteFormContent() {
  const searchParams = useSearchParams();

  const [category, setCategory] = useState('football');
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('moq');
  const [destination, setDestination] = useState('');
  const [incoterm, setIncoterm] = useState('fob');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [honeyTrap, setHoneyTrap] = useState('');

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [successReference, setSuccessReference] = useState<string | null>(null);

  // Pre-populate if query parameters exist
  useEffect(() => {
    const qProduct = searchParams.get('product');
    const qCategory = searchParams.get('category');
    if (qProduct) setProduct(qProduct);
    if (qCategory === 'badminton' || qCategory === 'football') {
      setCategory(qCategory);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('category', category);
      formData.append('product', product);
      formData.append('quantity', quantity);
      formData.append('destination', destination);
      formData.append('incoterm', incoterm);
      formData.append('name', name);
      formData.append('company', company);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('notes', notes);
      formData.append('website_trap', honeyTrap);
      if (file) {
        formData.append('file', file);
      }

      const res = await fetch('/api/quote', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setErrors(result.errors || ['Failed to submit quotation request.']);
      } else {
        setSuccessReference(result.reference || 'RFQ-2026-CONFIRMED');
      }
    } catch {
      setErrors(['Network error submitting quote. Please connect directly via WhatsApp or email.']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {errors.length > 0 && (
          <div className="p-4 bg-red-50 border border-red-300 rounded text-red-800 text-xs font-mono">
            <strong>Please resolve the following:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Hidden Honeypot for spam bot mitigation */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_trap">Leave this blank</label>
          <input
            id="website_trap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeyTrap}
            onChange={(e) => setHoneyTrap(e.target.value)}
          />
        </div>

        {/* Section 1: Equipment & Volume Specifications */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between pb-2 border-b border-outline-variant">
            <h3 className="font-headline font-bold text-sm uppercase text-primary tracking-wide">
              1. Procurement Requirements
            </h3>
            <span className="text-[11px] font-mono text-secondary font-semibold">Direct Factory Intake</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors cursor-pointer"
              >
                <option value="football">Football / Soccer Equipment</option>
                <option value="badminton">Badminton Rackets &amp; Equipment</option>
                <option value="both">Multi-Category Container Sourcing</option>
                <option value="oem">Custom OEM &amp; Private Label Project</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                Target Model / SKU <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder="e.g. Pro Match Thermal-Bonded Football or Nanoflare Carbon Racket"
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                Estimated Volume <span className="text-red-500">*</span>
              </label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors cursor-pointer"
              >
                <option value="moq">Evaluation Batch / Standard MOQ</option>
                <option value="1000-5000">1,000 – 5,000 units</option>
                <option value="5000-20000">5,000 – 20,000 units</option>
                <option value="20ft-fcl">20ft Container (FCL)</option>
                <option value="40ft-hq">40ft HQ Container (FCL)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                Preferred Incoterm <span className="text-red-500">*</span>
              </label>
              <select
                value={incoterm}
                onChange={(e) => setIncoterm(e.target.value)}
                required
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors cursor-pointer"
              >
                <option value="fob">FOB (Karachi Port / Sialkot Dry Port)</option>
                <option value="cif">CIF (Destination Seaport of Choice)</option>
                <option value="ddp">DDP (Delivered Duty Paid Door-to-Door)</option>
                <option value="exw">EXW (Factory Warehouse Pickup)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono uppercase font-bold text-primary">
              Destination Country &amp; Port <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Rotterdam Seaport (Netherlands) or Los Angeles, CA (USA)"
              className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Section 2: Contact Information */}
        <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant">
          <div className="flex items-center justify-between pb-2 border-b border-outline-variant">
            <h3 className="font-headline font-bold text-sm uppercase text-primary tracking-wide">
              2. Commercial Account Details
            </h3>
            <span className="text-[11px] font-mono text-on-surface-variant">B2B Trade Accounts Only</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                Company / Club Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Apex Sports Imports Ltd."
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                Contact Person Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Henderson, Procurement Director"
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                Corporate Work Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="procurement@yourcompany.com"
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase font-bold text-primary">
                WhatsApp / Direct Telephone (Optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000 or country code"
                className="w-full h-11 px-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono uppercase font-bold text-primary">
              Custom Branding / Packaging Notes (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Specify custom logo requirements, target test standards, bladder/casing thickness, or packaging barcoding..."
              className="w-full p-3 bg-surface-container-low border border-outline-variant rounded font-body text-sm text-primary focus:bg-white focus:border-primary focus:outline-none transition-colors resize-y"
            />
          </div>

          {/* Optional File Attachment */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono uppercase font-bold text-primary">
              Tech Pack / Artwork Attachment (Optional, Max 15MB)
            </label>
            <div className="p-4 bg-surface-container-low border border-dashed border-outline-variant rounded flex flex-col items-center justify-center gap-2 text-center cursor-pointer hover:bg-slate-50 transition-colors relative">
              <input
                type="file"
                accept=".pdf,.ai,.eps,.zip,.png,.jpg,.jpeg"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setFile(e.target.files[0]);
                  }
                }}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <span className="text-xs font-mono text-primary font-bold">
                {file ? `Attached: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)` : 'Click or drag PDF, AI, EPS, ZIP, or image here'}
              </span>
              <span className="text-[11px] font-mono text-on-surface-variant">
                Confidential tech pack review under standard factory NDA.
              </span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 flex flex-col gap-3">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={loading}
            className="w-full text-center font-bold tracking-wider"
          >
            {loading ? 'Routing Procurement Docket...' : 'Submit Commercial Quote Request →'}
          </Button>

          <div className="flex items-center justify-center gap-2 text-xs font-mono text-on-surface-variant text-center">
            <span className="text-secondary font-bold">🔒</span>
            <span>Covered by mutual factory NDA. Itemized FOB/CIF response guaranteed within 24–48 hours.</span>
          </div>
        </div>
      </form>

      {/* Success Modal */}
      {successReference && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-surface-container-lowest max-w-lg w-full rounded border border-outline-variant p-6 sm:p-8 shadow-2xl flex flex-col gap-6">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl font-bold">
              ✓
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono text-secondary uppercase font-bold">
                COMMERCIAL INQUIRY REGISTERED
              </span>
              <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-primary">
                RFQ Docket Generated
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Your procurement dossier has been logged and assigned to our export sales division. An itemized FOB/CIF price matrix docket will be delivered to <strong>{email}</strong> within 24 to 48 hours.
              </p>
            </div>

            <div className="p-3 bg-surface-container-low rounded border border-outline-variant font-mono text-xs flex flex-col gap-1">
              <span className="text-slate-400 uppercase text-[10px]">Tracking Reference:</span>
              <span className="font-bold text-primary text-sm">{successReference}</span>
              <span className="text-secondary text-[11px]">Direct Factory Export Desk (Sialkot Origin)</span>
            </div>

            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setSuccessReference(null);
                setProduct('');
                setDestination('');
                setCompany('');
                setEmail('');
                setNotes('');
                setFile(null);
              }}
              className="w-full text-center"
            >
              Return to Catalog
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

export function QuoteForm() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-mono text-xs text-slate-500">Loading procurement docket...</div>}>
      <QuoteFormContent />
    </Suspense>
  );
}
