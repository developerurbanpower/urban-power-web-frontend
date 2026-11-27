'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await apiFetch('/cms/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          name,
          mobile,
          email: email || undefined,
          subject,
          message,
        }),
      });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send enquiry');
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <h1 className="font-heading text-3xl font-bold text-slate-900">Contact Urban Power</h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Have a question about a beauty booking, scrap pickup, or upcoming service? Reach out to our support team.
          </p>
          <div className="space-y-3 pt-2 text-sm text-slate-700">
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-amber-600" /> +91 98765 43210
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-amber-600" /> support@urbanpower.in
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-amber-600" /> Jaipur, Rajasthan
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          {sent ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h2 className="mt-3 font-heading text-xl font-bold text-slate-900">
                Enquiry Received
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Our team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                maxLength={10}
                placeholder="10-digit Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
