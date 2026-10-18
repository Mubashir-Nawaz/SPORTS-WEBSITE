'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
        <div className="max-w-7xl mx-auto h-16 sm:h-[68px] px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Official Elvantis Brand Logo */}
          <Link
            href="/"
            className="flex items-center group shrink-0"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Elvantis Global"
          >
            <Image
              src="/logo/elvantis_horizontal_color.svg"
              alt="Elvantis Global - Sports Equipment Supplier"
              width={160}
              height={40}
              priority
              className="h-8 sm:h-9 w-auto object-contain dark:hidden"
            />
            <Image
              src="/logo/elvantis_horizontal_reverse.svg"
              alt="Elvantis Global - Sports Equipment Supplier"
              width={160}
              height={40}
              priority
              className="h-8 sm:h-9 w-auto object-contain hidden dark:block"
            />
          </Link>

          {/* Desktop Navigation (large screens only) */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium py-1 transition-colors relative ${active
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

          {/* Header Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Quick Search Toggle */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-1">
                  <input
                    type="text"
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    placeholder="Search..."
                    autoFocus
                    className="w-32 xs:w-44 sm:w-56 h-8 sm:h-9 px-2 sm:px-3 text-xs bg-surface-container-low border border-primary rounded text-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="p-1 text-on-surface-variant hover:text-primary cursor-pointer"
                    aria-label="Close search"
                  >
                    <Icons.Close className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="p-1.5 sm:p-2 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors cursor-pointer flex items-center justify-center"
                  aria-label="Search products"
                  title="Search products"
                >
                  <Icons.Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Theme Toggle Button (Light / Dark) */}
            <ThemeToggle />

            {/* Quote CTA for Medium & Desktop */}
            <div className="hidden md:block">
              <Button href="/contact" variant="primary" size="sm" className="whitespace-nowrap">
                Request a Quote
              </Button>
            </div>

            {/* Mobile Hamburger Toggle Button (ALWAYS visible on screens < xl) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1.5 sm:p-2 text-primary hover:bg-surface-container-low rounded border border-outline-variant transition-colors cursor-pointer flex items-center justify-center shrink-0"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <Icons.Close className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <Icons.Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Accessible, Full Screen / Overlay) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed top-16 sm:top-20 right-0 w-full max-w-sm h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] bg-surface-container-lowest border-l border-outline-variant p-5 sm:p-6 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div className="flex flex-col gap-4">
              {/* Mobile Search Bar */}
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Search footballs, rackets..."
                  className="flex-1 h-10 px-3 text-xs bg-surface-container-low border border-outline-variant rounded font-body text-primary focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-3.5 h-10 bg-primary text-on-primary rounded text-xs font-mono uppercase font-bold hover:opacity-90 transition-opacity"
                >
                  Search
                </button>
              </form>

              {/* Navigation Section */}
              <div className="flex flex-col gap-1 pt-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant px-3 pb-1">
                  Menu Navigation
                </span>
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded font-headline text-sm uppercase tracking-wide transition-colors ${active
                          ? 'bg-surface-container-low text-primary font-bold'
                          : 'text-on-surface hover:bg-surface-container-low'
                        }`}
                    >
                      <span>{link.label}</span>
                      <Icons.ChevronRight className="w-3.5 h-3.5 opacity-40" />
                    </Link>
                  );
                })}
              </div>

              {/* Direct Quick Contact Buttons */}
              <div className="pt-3 border-t border-outline-variant flex flex-col gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant px-3">
                  Direct Inquiries
                </span>
                <a
                  href="https://wa.me/923358020079"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3.5 py-2.5 bg-blue-50 dark:bg-blue-950/40 text-[#0A559F] dark:text-[#3D8FE0] rounded border border-blue-200 dark:border-blue-900/60 text-xs font-mono font-bold hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Icons.Phone className="w-4 h-4 text-[#0A559F] dark:text-[#3D8FE0]" />
                    <span>WhatsApp: +92 335 8020079</span>
                  </span>
                  <Icons.ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </a>

                <a
                  href="mailto:maratabnawaz1486@gmail.com"
                  className="flex items-center justify-between px-3.5 py-2.5 bg-surface-container-low text-primary rounded border border-outline-variant text-xs font-mono font-medium truncate"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icons.Mail className="w-4 h-4 text-on-surface-variant shrink-0" />
                    <span className="truncate">maratabnawaz1486@gmail.com</span>
                  </span>
                  <Icons.ChevronRight className="w-3.5 h-3.5 opacity-40 shrink-0" />
                </a>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full text-center font-bold"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request a Commercial Quote →
              </Button>

              <div className="flex items-center justify-between text-xs font-mono text-on-surface-variant px-1">
                <span>Theme:</span>
                <ThemeToggle />
              </div>

              <div className="text-center font-mono text-[10px] uppercase text-on-surface-variant">
                Elvantis Global • Sialkot Export
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
