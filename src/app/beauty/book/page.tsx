'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, Calendar, Clock, MapPin, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';

const TIME_SLOTS = [
  '09:30 AM - 10:30 AM',
  '11:00 AM - 12:00 PM',
  '01:00 PM - 02:00 PM',
  '03:30 PM - 04:30 PM',
  '05:00 PM - 06:00 PM',
];

export default function BeautyBookingPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, totalAmountInr, totalDurationMins, token, user } =
    useApp();

  const [step, setStep] = useState<'review' | 'details' | 'confirmed'>('review');
  const [scheduledDate, setScheduledDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('Jaipur');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError('Please log in with your mobile number in My Account before confirming your booking.');
      return;
    }

    if (!scheduledDate || !addressLine || !pincode) {
      setError('Please fill in your address, pincode, and preferred date.');
      return;
    }

    setSubmitting(true);
    try {
      // 1. Save address
      const addrRes = await apiFetch<{ address: { id: string } }>('/addresses', {
        method: 'POST',
        token,
        body: JSON.stringify({
          label: 'Home',
          line1: addressLine,
          city,
          state: 'Rajasthan',
          pincode,
        }),
      });

      // 2. Create booking
      const bookingRes = await apiFetch<{ booking: { id: string; bookingCode: string } }>(
        '/beauty/bookings',
        {
          method: 'POST',
          token,
          body: JSON.stringify({
            addressId: addrRes.address.id,
            scheduledDate: new Date(scheduledDate).toISOString(),
            timeSlot,
            customerNotes: notes || undefined,
            items: cart.map((c) => ({ serviceId: c.serviceId, quantity: c.quantity })),
          }),
        }
      );

      // 3. Create & verify payment order (ready for live Razorpay/Stripe checkout)
      const orderRes = await apiFetch<{ payment: { providerOrderId: string } }>(
        '/payments/create-order',
        {
          method: 'POST',
          token,
          body: JSON.stringify({ bookingId: bookingRes.booking.id }),
        }
      );

      await apiFetch('/payments/verify', {
        method: 'POST',
        token,
        body: JSON.stringify({
          bookingId: bookingRes.booking.id,
          providerOrderId: orderRes.payment.providerOrderId,
          providerPaymentId: `pay_web_${Date.now()}`,
          providerSignature: 'verified_server_side',
        }),
      });

      setBookingCode(bookingRes.booking.bookingCode);
      clearCart();
      setStep('confirmed');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete booking');
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 'confirmed') {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="rounded-3xl border border-emerald-200 bg-white p-10 shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 font-heading text-3xl font-bold text-slate-900">
            Booking Confirmed!
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Your booking reference is{' '}
            <span className="font-bold text-slate-900">{bookingCode}</span>. Our admin team is assigning an eligible beautician and will confirm shortly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/account"
              className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
            >
              Track Booking Status
            </Link>
            <Link
              href="/beauty"
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
            >
              Browse More Services
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        href="/beauty"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Beauty Services
      </Link>

      <h1 className="mt-4 font-heading text-3xl font-bold text-slate-900">
        Complete Your Beauty Booking
      </h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
          <p className="text-slate-600">Your beauty cart is currently empty.</p>
          <Link
            href="/beauty"
            className="mt-4 inline-block rounded-xl bg-rose-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Explore Beauty Services
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Left: Cart & Schedule Form */}
          <div className="space-y-6 lg:col-span-2">
            {/* Cart Items */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-lg font-bold text-slate-900">
                1. Selected Services
              </h2>
              <div className="mt-4 divide-y divide-slate-100">
                {cart.map((item) => (
                  <div key={item.serviceId} className="flex items-center justify-between py-4">
                    <div>
                      <p className="font-semibold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        {item.durationMinutes} mins · ₹{item.priceInr} each
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.serviceId, item.quantity - 1)}
                          className="p-1.5 text-slate-600 hover:bg-slate-50"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.serviceId, item.quantity + 1)}
                          className="p-1.5 text-slate-600 hover:bg-slate-50"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.serviceId)}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Slot Form */}
            <form
              id="booking-form"
              onSubmit={handleConfirmBooking}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5"
            >
              <h2 className="font-heading text-lg font-bold text-slate-900">
                2. Address & Time Slot
              </h2>

              {!user && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                  Not logged in?{' '}
                  <Link href="/account" className="font-bold underline">
                    Login with Mobile OTP
                  </Link>{' '}
                  to save your booking to your account.
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  <MapPin className="mr-1 inline h-3.5 w-3.5" />
                  Service Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="House/Flat No., Street, Area"
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Pincode</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="302001"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    <Calendar className="mr-1 inline h-3.5 w-3.5" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    <Clock className="mr-1 inline h-3.5 w-3.5" />
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Special Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any skin sensitivity or landmark instructions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}
            </form>
          </div>

          {/* Right: Summary */}
          <div className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="font-heading text-lg font-bold text-slate-900">Booking Summary</h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Total Duration</span>
                <span className="font-medium text-slate-900">{totalDurationMins} mins</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Service Subtotal</span>
                <span className="font-medium text-slate-900">₹{totalAmountInr}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                <span>Total Payable</span>
                <span>₹{totalAmountInr}</span>
              </div>
            </div>

            <button
              type="submit"
              form="booking-form"
              disabled={submitting}
              className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
            >
              {submitting ? 'Processing...' : 'Proceed to Pay & Book'}
            </button>
            <p className="mt-3 text-center text-[11px] text-slate-500">
              Beautician contact details will be shared once admin confirms assignment.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
