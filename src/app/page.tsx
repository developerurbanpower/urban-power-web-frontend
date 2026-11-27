import Link from 'next/link';
import {
  Sparkles,
  Recycle,
  ShoppingBasket,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Headphones,
  Layers,
  BadgeIndianRupee,
  Smartphone,
  Star,
  Zap,
} from 'lucide-react';

const howItWorks = [
  {
    step: '01',
    title: 'Choose Your Service',
    desc: 'Pick from at-home Beauty Services or doorstep Scrap Collection on one unified platform.',
    accent: 'text-sky-600 bg-sky-50',
  },
  {
    step: '02',
    title: 'Select Your Requirements',
    desc: 'Add multiple beauty treatments to your cart or specify your recyclable scrap materials.',
    accent: 'text-orange-600 bg-orange-50',
  },
  {
    step: '03',
    title: 'Book or Submit Request',
    desc: 'Choose your address, preferred date & time slot, and confirm securely online.',
    accent: 'text-pink-600 bg-pink-50',
  },
  {
    step: '04',
    title: 'Service at Your Doorstep',
    desc: 'Relax while our verified professionals arrive on time with full hygiene and care.',
    accent: 'text-emerald-600 bg-emerald-50',
  },
];

const whyChooseUs = [
  {
    icon: Clock,
    title: 'Convenient Services',
    desc: 'Skip salon queues and scrapyard trips—everything comes right to your doorstep.',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: CheckCircle2,
    title: 'Easy Booking',
    desc: 'Smooth, mobile-first booking and request submission in under 60 seconds.',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent Pricing',
    desc: 'Upfront service rates and clear duration estimates with zero hidden charges.',
    color: 'bg-yellow-50 text-amber-600',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    desc: 'Responsive customer support for scheduling, rescheduling, and service queries.',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Experience',
    desc: 'Admin-verified beautician assignment and background-checked service partners.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Layers,
    title: 'One Unified Platform',
    desc: 'Beauty, Scrap, and upcoming Grocery & Home services managed from one account.',
    color: 'bg-violet-50 text-violet-600',
  },
];

const testimonials = [
  {
    name: 'Ananya Sharma',
    city: 'Jaipur',
    service: 'Beauty Services',
    quote:
      'Booked a facial and manicure at home. The beautician arrived on time with complete hygiene kits. Seamless experience!',
  },
  {
    name: 'Rohan Mehta',
    city: 'Jaipur',
    service: 'Scrap Services',
    quote:
      'Submitted a scrap pickup request for old iron and copper wires. Quick confirmation and very convenient doorstep collection.',
  },
  {
    name: 'Priya Nair',
    city: 'Jaipur',
    service: 'Beauty Services',
    quote:
      'Love that I can book multiple salon services in one slot. Transparent pricing and polite professionals.',
  },
];

export default function HomePage() {
  return (
    <main>
      {/* A. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="animate-fade-up space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-bold text-sky-800">
              <Zap className="h-3.5 w-3.5 fill-yellow-400 text-amber-500" />
              Powered by Urban Power · Multi-Service Home Platform
            </span>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Everything You Need,{' '}
              <span className="text-sky-600">All in One</span>{' '}
              <span className="text-orange-600">Place.</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              From beauty services at your doorstep to convenient scrap collection, Urban Power makes everyday services simple, reliable and accessible.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/beauty"
                className="inline-flex items-center gap-2 rounded-xl border border-pink-200 bg-pink-50 px-6 py-3.5 text-sm font-semibold text-pink-800 transition hover:bg-pink-100"
              >
                Book Beauty Service
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Verified Professionals
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-orange-500" />
                On-Time Doorstep Service
              </span>
              <span className="flex items-center gap-1.5">
                <BadgeIndianRupee className="h-4 w-4 text-sky-600" />
                Transparent Pricing
              </span>
            </div>
          </div>

          {/* Visual Feature Cards for Beauty & Scrap */}
          <div className="grid gap-5 sm:grid-cols-2">
            <Link
              href="/beauty"
              className="group rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-pink-200 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                <Sparkles className="h-6 w-6" />
              </div>
              <span className="mt-4 inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                Active Now
              </span>
              <h2 className="mt-2 font-heading text-xl font-bold text-slate-900">
                At-Home Beauty Salon
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Facials, waxing, threading, manicure, hair spa & bridal makeup by trained beauticians.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pink-600 group-hover:gap-2 transition-all">
                Book Now <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/scrap"
              className="group rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md sm:mt-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Recycle className="h-6 w-6" />
              </div>
              <span className="mt-4 inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                Active Now
              </span>
              <h2 className="mt-2 font-heading text-xl font-bold text-slate-900">
                Scrap Collection
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Sell copper, aluminium, iron, brass, steel & recyclables with easy doorstep pickup.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 group-hover:gap-2 transition-all">
                Submit Request <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* B. OUR SERVICES */}
      <section id="services" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Designed to grow with your everyday needs—explore our active services and upcoming launches.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* Beauty */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-pink-200 hover:shadow-md">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Active
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
                  Beauty Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-600" />
                    At-home salon services
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-600" />
                    Professional beauty services
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-600" />
                    Easy appointment booking
                  </li>
                </ul>
              </div>
              <Link
                href="/beauty"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-pink-700"
              >
                Explore Beauty <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Scrap */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-200 hover:shadow-md">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Recycle className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Active
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
                  Scrap Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Sell your recyclable scrap
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Multiple scrap material categories
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Convenient scrap collection
                  </li>
                </ul>
              </div>
              <Link
                href="/scrap"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Explore Scrap <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Grocery Coming Soon */}
            <div className="flex flex-col justify-between rounded-2xl border border-yellow-200 bg-yellow-50/40 p-7 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-amber-700">
                    <ShoppingBasket className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    Coming Soon
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
                  Grocery Services
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Fresh groceries, daily essentials, and fast home delivery—launching soon on Urban Power.
                </p>
              </div>
              <Link
                href="/grocery"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-semibold text-amber-900 transition hover:bg-amber-50"
              >
                Coming Soon — Notify Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* C. HOW URBAN POWER WORKS */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How Urban Power Works
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Four simple steps from selection to doorstep completion.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className={`inline-block rounded-lg px-2.5 py-1 font-heading text-sm font-bold ${item.accent}`}>
                  {item.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. WHY CHOOSE URBAN POWER */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Why Choose Urban Power?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built around convenience, quality assurance, and complete transparency.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. ABOUT URBAN POWER & TESTIMONIALS */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                About Urban Power
              </span>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900">
                One Growing Platform for Everyday Home & Local Services
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Urban Power was created to remove the friction of managing multiple apps and unreliable local contacts. Whether you are booking a trusted beautician for an at-home session or scheduling a scrap pickup, our platform brings verified quality and clear communication together.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700"
              >
                Learn more about us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-slate-500">{t.service}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-2 text-xs font-semibold text-slate-900">
                    {t.name} · <span className="font-normal text-slate-500">{t.city}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. APP PROMOTION SECTION */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 px-8 py-12 text-white sm:px-12 lg:grid-cols-2">
            <div className="space-y-5">
              <span className="inline-block rounded-full bg-yellow-400/20 px-3 py-1 text-xs font-semibold text-yellow-300">
                Mobile App
              </span>
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Get Urban Power on Your Phone
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Book beauty appointments, track your beautician assignment, and schedule scrap pickups on the go with the Urban Power mobile app.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  <Smartphone className="h-4 w-4" />
                  App Store
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  <Smartphone className="h-4 w-4" />
                  Google Play
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="animate-float-slow w-64 rounded-3xl border-4 border-slate-700 bg-slate-800 p-4 shadow-2xl">
                <div className="space-y-3 rounded-2xl bg-white p-4 text-slate-900">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-extrabold">
                      <span className="text-sky-600">Urban</span>
                      <span className="text-orange-600">Power</span>
                    </span>
                    <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      Live
                    </span>
                  </div>
                  <div className="rounded-xl bg-pink-50 p-3">
                    <p className="text-xs font-bold text-pink-900">Beauty at Home</p>
                    <p className="text-[11px] text-pink-700">Next slot: Today, 4:00 PM</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3">
                    <p className="text-xs font-bold text-emerald-900">Scrap Pickup</p>
                    <p className="text-[11px] text-emerald-700">Doorstep collection</p>
                  </div>
                  <div className="rounded-xl bg-slate-100 p-3">
                    <p className="text-xs font-bold text-slate-700">Grocery</p>
                    <p className="text-[11px] text-slate-500">Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
