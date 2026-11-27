'use client';

import React, { useState } from 'react';
import { ShoppingBasket, Bell, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';

export default function GroceryComingSoonPage() {
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await apiFetch('/grocery/notify-me', {
        method: 'POST',
        body: JSON.stringify({ contact, city: city || undefined }),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to join waitlist');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-3xl border border-amber-200 bg-amber-50/40 p-8 text-center sm:p-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <ShoppingBasket className="h-8 w-8" />
          </div>
          <span className="mt-5 inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
            Coming Soon
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Fresh Essentials, Coming Soon to Your Doorstep.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
            We are preparing Urban Power Grocery for fast, reliable daily essentials delivery. Leave your mobile number or email to get notified as soon as we launch in your area.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-emerald-200 bg-white p-6">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
              <p className="mt-2 font-semibold text-slate-900">You&apos;re on the early-access list!</p>
              <p className="mt-1 text-xs text-slate-500">
                We will notify you when Urban Power Grocery goes live.
              </p>
            </div>
          ) : (
            <form onSubmit={handleNotify} className="mx-auto mt-8 max-w-md space-y-3">
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Enter mobile number or email"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-amber-600 focus:outline-none"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City (optional)"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-amber-600 focus:outline-none"
              />
              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                <Bell className="h-4 w-4" />
                {loading ? 'Saving...' : 'Notify Me'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
