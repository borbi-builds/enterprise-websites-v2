'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/foundation/Button';

interface NavbarProps {
  siteName: string;
  navLinks: Array<{ label: string; href: string }>;
  ctaHref?: string;
  ctaLabel?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  siteName,
  navLinks,
  ctaHref = '#contact',
  ctaLabel = 'Get Started',
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-navy text-ivory sticky top-0 z-50 shadow-lg border-b-2 border-purple border-opacity-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-display font-bold text-2xl hover:text-purple hover:scale-105 transition-all duration-200 tracking-tight">
            {siteName}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-semibold font-display tracking-wide hover:text-purple transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
            <Button variant="secondary" size="sm">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded hover:bg-purple hover:bg-opacity-20 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-purple border-opacity-30">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 hover:text-purple transition text-sm font-semibold font-display tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            <Button variant="secondary" size="sm" className="w-full mt-4">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
