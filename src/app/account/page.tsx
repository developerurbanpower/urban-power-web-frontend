'use client';

import React, { useEffect, useState } from 'react';
import { Phone, KeyRound, LogOut, Calendar, Clock, MapPin, UserCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';

interface Booking {
  id: string;
  bookingCode: string;
  scheduledDate: string;
  timeSlot: string;
  totalAmountInr: number;
  status: string;
  assignmentStatus: string;
  items: { id: string; serviceName: string; quantity: number; priceInr: number }[];
  address: { line1: string; city: string; pincode: string };
  beautician?: { name: string; experienceYears: number; mobile?: string } | null;
}

export default function AccountPage() {
  const { user, token, setAuth, logout } = useApp();
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchBookings = (authToken: string) => {
    apiFetch<{ bookings: Booking[] }>('/beauty/bookings/my', { token: authToken })
      .then((res) => setBookings(res.bookings || []))
      .catch(() => {});
  };

  useEffect(() => {
    if (token) {
      fetchBookings(token);
    }
  }, [token]);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ devOtp?: string }>('/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ mobile }),
      });
      setOtpSent(true);
      if (res.devOtp) setDevOtpHint(res.devOtp);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ token: string; user: { id: string; mobile: string; name: string | null; email: string | null; role: string } }>(
        '/auth/verify-otp',
        {
          method: 'POST',
          body: JSON.stringify({ mobile, otp, name: name || undefined }),
        }
      );
      setAuth(res.token, res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!token) return;
    try {
      await apiFetch(`/beauty/bookings/${bookingId}/cancel`, {
        method: 'POST',
        token,
        body: JSON.stringify({ reason: 'Cancelled by customer' }),
      });
      fetchBookings(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to cancel booking');
    }
  };

  if (!user) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="font-heading text-2xl font-bold text-slate-900">
            Login or Sign Up
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Enter your mobile number to receive a 6-digit OTP and manage your bookings.
          </p>

          {!otpSent ? (
            <form onSubmit={handleRequestOtp} className="mt-6 space-y-4">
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
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>
              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
              {devOtpHint && (
                <div className="rounded-xl bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
                  Development OTP: <span className="font-bold">{devOtpHint}</span>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Your Name (optional for new users)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  <KeyRound className="mr-1 inline h-3.5 w-3.5" />
                  6-Digit OTP
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>
              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
              >
                {loading ? 'Verifying...' : 'Verify & Continue'}
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="font-heading text-2xl font-bold text-slate-900">
            Welcome, {user.name || user.mobile}
          </h1>
          <p className="text-sm text-slate-500">Mobile: +91 {user.mobile}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>

      <h2 className="mt-10 font-heading text-xl font-bold text-slate-900">
        Your Beauty Bookings
      </h2>

      {bookings.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          No bookings found yet.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-base font-bold text-slate-900">
                  {b.bookingCode}
                </span>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                  {b.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(b.scheduledDate).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {b.timeSlot}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {b.address.line1}, {b.address.city} - {b.address.pincode}
                </span>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 text-sm">
                <ul className="space-y-1 text-slate-700">
                  {b.items.map((item) => (
                    <li key={item.id}>
                      {item.serviceName} × {item.quantity} — ₹{item.priceInr * item.quantity}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 font-bold text-slate-900">Total: ₹{b.totalAmountInr}</p>
              </div>

              {b.beautician && b.assignmentStatus === 'CONFIRMED' && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-900">
                  <UserCheck className="h-4 w-4 shrink-0" />
                  <span>
                    Assigned Beautician: <strong>{b.beautician.name}</strong>
                    {b.beautician.mobile ? ` · Contact: ${b.beautician.mobile}` : ''}
                  </span>
                </div>
              )}

              {b.status !== 'COMPLETED' && b.status !== 'CANCELLED' && (
                <button
                  type="button"
                  onClick={() => handleCancelBooking(b.id)}
                  className="mt-4 rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
