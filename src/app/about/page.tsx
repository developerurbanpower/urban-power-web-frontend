export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
        About Urban Power
      </span>
      <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Making Everyday Home & Local Services Simple and Reliable
      </h1>
      <p className="mt-5 text-base leading-relaxed text-slate-600">
        Urban Power is a multi-service platform built to connect households with verified, convenient doorstep services under one roof. Today, customers can book at-home Beauty Services and schedule Scrap Collection, with Grocery Delivery and additional Home Services launching soon.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-slate-900">Our Mission</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Deliver trustworthy, transparent, and timely services at your doorstep while empowering local professionals with fair opportunities.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-slate-900">Built for Scale</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Our modular service architecture lets us introduce new categories seamlessly without disrupting your experience.
          </p>
        </div>
      </div>
    </main>
  );
}
