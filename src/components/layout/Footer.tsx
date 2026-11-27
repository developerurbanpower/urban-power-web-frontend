import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <BrandLogo darkText={false} />
            <p className="text-sm leading-relaxed text-slate-400">
              A modern multi-service platform connecting households with trusted at-home beauty professionals, doorstep scrap collection, and upcoming local essentials.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/beauty" className="hover:text-sky-400 transition-colors">
                  At-Home Beauty Services
                </Link>
              </li>
              <li>
                <Link href="/scrap" className="hover:text-emerald-400 transition-colors">
                  Scrap Pickup & Recycling
                </Link>
              </li>
              <li>
                <Link href="/grocery" className="hover:text-yellow-400 transition-colors">
                  Grocery Delivery (Coming Soon)
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-orange-400 transition-colors">
                  Track My Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Company */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Company & Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-sky-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-sky-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-sky-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-sky-400 transition-colors">
                  Cancellation & Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-yellow-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sky-400" />
                <span>support@urbanpower.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                <span>Jaipur, Rajasthan — Expanding across India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Urban Power. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-slate-300">Instagram</a>
            <a href="#" className="hover:text-slate-300">Facebook</a>
            <a href="#" className="hover:text-slate-300">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
