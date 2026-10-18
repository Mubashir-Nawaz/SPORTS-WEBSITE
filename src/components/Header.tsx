'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Icons } from '@/components/ui/Icons';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { label: 'All Products', href: '/products' },
    { label: 'Football', href: '/football' },
    { label: 'Badminton', href: '/badminton' },
    { label: 'Custom Orders', href: '/custom-orders' },
    { label: 'Wholesale', href: '/wholesale' },
    { label: 'Quality', href: '/quality' },
    { label: 'About', href: '/about' },
  ];

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle Escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant transition-colors duration-200">
        <div className="max-w-7xl mx-auto h-20 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 bg-primary text-on-primary rounded flex items-center justify-center font-bold text-lg tracking-tight group-hover:opacity-90 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-lg tracking-tight uppercase text-primary leading-tight">
                ELVANTIS<span className="text-secondary ml-1">GLOBAL</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-on-surface-variant leading-none">
                Footballs &amp; Badmintons
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium py-1 transition-colors relative ${
                    active
                      ? 'text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Action Buttons & Theme Switcher */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* MOQ Pill */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-on-surface-variant bg-surface-container-low rounded border border-outline-variant">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>MOQ: 2 Units</span>
            </div>

            {/* Quick Search Toggle */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-1">
                  <input
                    type="text"
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    placeholder="Search equipment..."
                    autoFocus
                    className="w-40 sm:w-56 h-9 px-3 text-xs bg-surface-container-low border border-primary rounded text-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="p-1.5 text-on-surface-variant hover:text-primary cursor-pointer"
                    aria-label="Close search"
                  >
                    <Icons.Close className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors cursor-pointer flex items-center justify-center"
                  aria-label="Search products"
                  title="Search products"
                >
                  <Icons.Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Theme Toggle Button (Light / Dark) */}
            <ThemeToggle />

            {/* Quote CTA */}
            <Button href="/contact" variant="primary" size="sm" className="hidden sm:inline-flex whitespace-nowrap">
              Request a Quote
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-primary hover:bg-surface-container rounded transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <Icons.Close className="w-6 h-6" />
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed top-20 right-0 w-full max-w-sm h-[calc(100vh-5rem)] bg-surface-container-lowest border-l border-outline-variant p-6 flex flex-col justify-between overflow-y-auto shadow-xl">
            <div className="flex flex-col gap-3">
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 h-10 px-3 text-sm bg-surface-container-low border border-outline-variant rounded text-primary focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3 h-10 bg-primary text-on-primary rounded text-xs font-mono uppercase font-bold"
                >
                  Search
                </button>
              </form>

              <span className="text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                Navigation
              </span>
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded text-base font-medium transition-colors ${
                      active
                        ? 'bg-surface-container-low text-primary font-semibold'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 border-t border-outline-variant flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-on-surface-variant">Color Theme</span>
                <ThemeToggle />
              </div>

              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request a Quote
              </Button>
              <div className="text-center font-mono text-xs text-on-surface-variant">
                Direct B2B Wholesale Export
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
