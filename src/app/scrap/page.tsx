'use client';

import React, { useEffect, useState } from 'react';
import { Recycle, CheckCircle2, Phone, Calendar, MapPin, Package } from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface ScrapCategory {
  id: string;
  slug: string;
  name: string;
  description?: string;
}

const FALLBACK_SCRAP: ScrapCategory[] = [
  { id: 'copper', slug: 'copper', name: 'Copper', description: 'Copper wires, pipes, motors, and utensils.' },
  { id: 'aluminium', slug: 'aluminium', name: 'Aluminium', description: 'Aluminium frames, sheets, cans, and cables.' },
  { id: 'iron', slug: 'iron', name: 'Iron', description: 'Cast iron, rods, grills, and heavy iron scrap.' },
  { id: 'brass', slug: 'brass', name: 'Brass', description: 'Brass fittings, taps, valves, and decorative items.' },
  { id: 'steel', slug: 'steel', name: 'Steel', description: 'Stainless steel utensils, sheets, and appliances.' },
  { id: 'other-recyclables', slug: 'other-recyclables', name: 'Other Recyclable Materials', description: 'Paper, cardboard, e-waste, and mixed recyclables.' },
];

export default function ScrapPage() {
  const [categories, setCategories] = useState<ScrapCategory[]>(FALLBACK_SCRAP);
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [scrapCategoryId, setScrapCategoryId] = useState('');
  const [approxQuantity, setApproxQuantity] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [instructions, setInstructions] = useState('');
  const [requestCode, setRequestCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    apiFetch<{ categories: ScrapCategory[] }>('/scrap/categories')
      .then((res) => {
        if (res.categories?.length) {
          setCategories(res.categories);
          setScrapCategoryId(res.categories[0].id);
        }
      })
      .catch(() => {
        setScrapCategoryId(FALLBACK_SCRAP[0].id);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await apiFetch<{ request: { requestCode: string } }>('/scrap/requests', {
        method: 'POST',
        body: JSON.stringify({
          customerName,
          mobile,
          pickupAddress,
          scrapCategoryId: scrapCategoryId || categories[0]?.id,
          approxQuantity,
          preferredDate: new Date(preferredDate).toISOString(),
          instructions: instructions || undefined,
          photoUrls: [],
        }),
      });
      setRequestCode(res.request.requestCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit scrap request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="pb-20">
      {/* Banner */}
      <section className="border-b border-emerald-100 bg-emerald-50/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Recycle className="h-3.5 w-3.5" />
              Doorstep Scrap Collection
            </span>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Sell Your Recyclable Scrap Effortlessly
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Schedule a convenient doorstep pickup for copper, aluminium, iron, brass, steel, and other recyclable materials.
            </p>
          </div>
        </div>
      </section>

      {/* Material Categories */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-slate-900">
            Scrap Material Categories
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Package className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">{cat.name}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scrap Request Form */}
      <section id="request-form" className="py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Submit Scrap Pickup Request
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Fill out the details below and our collection team will coordinate your pickup.
            </p>

            {requestCode ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
                <h3 className="mt-3 font-heading text-xl font-bold text-slate-900">
                  Scrap Request Submitted!
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Reference Code: <span className="font-bold text-slate-900">{requestCode}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setRequestCode(null)}
                  className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Customer Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      <Phone className="mr-1 inline h-3.5 w-3.5" />
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    <MapPin className="mr-1 inline h-3.5 w-3.5" />
                    Pickup Address
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    placeholder="Full address with landmark and pincode"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Scrap Material Type
                    </label>
                    <select
                      value={scrapCategoryId}
                      onChange={(e) => setScrapCategoryId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Approximate Quantity
                    </label>
                    <input
                      type="text"
                      required
                      value={approxQuantity}
                      onChange={(e) => setApproxQuantity(e.target.value)}
                      placeholder="e.g., 15 kg"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      <Calendar className="mr-1 inline h-3.5 w-3.5" />
                      Preferred Pickup Date
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Additional Instructions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="Floor details, gate instructions, or mixed items note..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Scrap Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
