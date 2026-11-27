'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { BrandLogo } from '@/components/layout/BrandLogo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/beauty', label: 'Beauty Services' },
  { href: '/scrap', label: 'Scrap Services' },
  { href: '/grocery', label: 'Grocery', badge: 'Soon' },
  { href: '/contact', label: 'Contact Us' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, user } = useApp();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Subtle 3-color brand accent bar matching the UP logo */}
      <div className="h-1 w-full bg-gradient-to-r from-sky-600 via-yellow-400 to-orange-600" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/">
          <BrandLogo />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  active ? 'text-sky-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {totalItems > 0 && (
            <Link
              href="/beauty/book"
              className="relative inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50 px-3 py-2 text-xs font-semibold text-pink-800 transition hover:bg-pink-100"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart ({totalItems})</span>
            </Link>
          )}

          <Link
            href="/account"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <User className="h-4 w-4" />
            <span>{user ? user.name || user.mobile : 'Login / Sign Up'}</span>
          </Link>

          <Link
            href="/beauty"
            className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            Book a Service
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    Coming Soon
                  </span>
                )}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-center text-sm font-medium text-slate-700"
              >
                {user ? 'My Account' : 'Login / Sign Up'}
              </Link>
              <Link
                href="/beauty"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-sky-600 px-3 py-2.5 text-center text-sm font-semibold text-white"
              >
                Book a Service
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
