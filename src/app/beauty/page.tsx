'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Clock,
  Plus,
  Check,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  Star,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useApp } from '@/context/AppContext';

interface BeautyCategory {
  id: string;
  slug: string;
  name: string;
  description?: string;
}

interface BeautyService {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  durationMinutes: number;
  priceInr: number;
  discountPrice?: number | null;
  isPopular?: boolean;
  category: { id: string; name: string; slug: string };
}

const FALLBACK_CATEGORIES: BeautyCategory[] = [
  { id: 'all', slug: 'all', name: 'All Services' },
  { id: 'facial-services', slug: 'facial-services', name: 'Facial Services' },
  { id: 'waxing', slug: 'waxing', name: 'Waxing' },
  { id: 'threading', slug: 'threading', name: 'Threading' },
  { id: 'manicure-pedicure', slug: 'manicure-pedicure', name: 'Manicure & Pedicure' },
  { id: 'hair-services', slug: 'hair-services', name: 'Hair Services' },
  { id: 'cleanup', slug: 'cleanup', name: 'Cleanup' },
  { id: 'bridal-party-makeup', slug: 'bridal-party-makeup', name: 'Bridal & Party Makeup' },
];

const FALLBACK_SERVICES: BeautyService[] = [
  {
    id: 'svc-1',
    slug: 'signature-glow-facial',
    name: 'Signature Glow Facial',
    shortDesc: 'Deep cleansing, exfoliation, massage, and hydrating glow mask.',
    durationMinutes: 60,
    priceInr: 1299,
    isPopular: true,
    category: { id: 'facial-services', name: 'Facial Services', slug: 'facial-services' },
  },
  {
    id: 'svc-2',
    slug: 'vitamin-c-brightening-facial',
    name: 'Vitamin C Brightening Facial',
    shortDesc: 'Antioxidant-rich facial to restore radiance and even skin tone.',
    durationMinutes: 60,
    priceInr: 1499,
    isPopular: true,
    category: { id: 'facial-services', name: 'Facial Services', slug: 'facial-services' },
  },
  {
    id: 'svc-3',
    slug: 'full-arms-legs-rica-wax',
    name: 'Full Arms & Legs Rica Waxing',
    shortDesc: 'Gentle Italian Rica wax for smooth, irritation-free skin.',
    durationMinutes: 45,
    priceInr: 999,
    isPopular: true,
    category: { id: 'waxing', name: 'Waxing', slug: 'waxing' },
  },
  {
    id: 'svc-4',
    slug: 'eyebrow-upper-lip-threading',
    name: 'Eyebrow & Upper Lip Threading',
    shortDesc: 'Clean, precise shaping using hygienic organic cotton thread.',
    durationMinutes: 20,
    priceInr: 149,
    category: { id: 'threading', name: 'Threading', slug: 'threading' },
  },
  {
    id: 'svc-5',
    slug: 'classic-spa-mani-pedi',
    name: 'Classic Spa Manicure & Pedicure',
    shortDesc: 'Soak, cuticle care, scrub, massage, and nail polish finish.',
    durationMinutes: 75,
    priceInr: 1199,
    isPopular: true,
    category: { id: 'manicure-pedicure', name: 'Manicure & Pedicure', slug: 'manicure-pedicure' },
  },
  {
    id: 'svc-6',
    slug: 'keratin-nourish-hair-spa',
    name: 'Keratin Nourish Hair Spa',
    shortDesc: 'Deep conditioning steam spa for soft, frizz-free hair.',
    durationMinutes: 50,
    priceInr: 1099,
    category: { id: 'hair-services', name: 'Hair Services', slug: 'hair-services' },
  },
  {
    id: 'svc-7',
    slug: 'charcoal-detox-cleanup',
    name: 'Charcoal Detox Cleanup',
    shortDesc: 'Unclogs pores and removes tan & impurities in 35 minutes.',
    durationMinutes: 35,
    priceInr: 699,
    category: { id: 'cleanup', name: 'Cleanup', slug: 'cleanup' },
  },
  {
    id: 'svc-8',
    slug: 'hd-party-makeup-styling',
    name: 'HD Party Makeup & Hair Styling',
    shortDesc: 'Long-lasting HD makeup with complimentary hair styling.',
    durationMinutes: 90,
    priceInr: 3499,
    isPopular: true,
    category: { id: 'bridal-party-makeup', name: 'Bridal & Party Makeup', slug: 'bridal-party-makeup' },
  },
];

export default function BeautyPage() {
  const [categories, setCategories] = useState<BeautyCategory[]>(FALLBACK_CATEGORIES);
  const [services, setServices] = useState<BeautyService[]>(FALLBACK_SERVICES);
  const [selectedSlug, setSelectedSlug] = useState<string>('all');
  const { cart, addToCart, totalItems, totalAmountInr, totalDurationMins } = useApp();

  useEffect(() => {
    apiFetch<{ categories: BeautyCategory[] }>('/beauty/categories')
      .then((res) => {
        if (res.categories?.length) {
          setCategories([{ id: 'all', slug: 'all', name: 'All Services' }, ...res.categories]);
        }
      })
      .catch(() => {});

    apiFetch<{ services: BeautyService[] }>('/beauty/services')
      .then((res) => {
        if (res.services?.length) {
          setServices(res.services);
        }
      })
      .catch(() => {});
  }, []);

  const filteredServices =
    selectedSlug === 'all'
      ? services
      : services.filter((s) => s.category?.slug === selectedSlug);

  return (
    <main className="pb-24">
      {/* Beauty Banner */}
      <section className="border-b border-rose-100 bg-rose-50/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
              <Sparkles className="h-3.5 w-3.5" />
              At-Home Salon & Beauty Services
            </span>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Salon-Grade Beauty Care, Delivered at Your Home
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Select one or multiple beauty treatments, pick your preferred time slot, and let our admin-verified beauticians bring the salon experience to you.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-rose-700" />
                Single-Use Hygienic Kits
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-amber-500" />
                Trained & Verified Beauticians
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter + Service Catalogue */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto pb-3">
            {categories.map((cat) => {
              const active = selectedSlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedSlug(cat.slug)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-rose-700 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Service Cards Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((svc) => {
              const inCart = cart.find((item) => item.serviceId === svc.id);
              const effectivePrice = svc.discountPrice ?? svc.priceInr;
              return (
                <div
                  key={svc.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-800">
                        {svc.category?.name}
                      </span>
                      {svc.isPopular && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                          Popular
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
                      {svc.name}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {svc.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="font-heading text-lg font-bold text-slate-900">
                        ₹{effectivePrice}
                      </p>
                      <p className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {svc.durationMinutes} mins
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          serviceId: svc.id,
                          name: svc.name,
                          categoryName: svc.category?.name || 'Beauty',
                          durationMinutes: svc.durationMinutes,
                          priceInr: effectivePrice,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                        inCart
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check className="h-4 w-4" />
                          Added ({inCart.quantity})
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[92%] max-w-3xl -translate-x-1/2 rounded-2xl border border-slate-800 bg-slate-900 px-5 py-3.5 text-white shadow-xl">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">
                  {totalItems} {totalItems === 1 ? 'service' : 'services'} selected · ₹{totalAmountInr}
                </p>
                <p className="text-xs text-slate-300">
                  Estimated duration: {totalDurationMins} mins
                </p>
              </div>
            </div>
            <Link
              href="/beauty/book"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Proceed to Book
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
