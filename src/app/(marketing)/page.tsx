import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { FEATURES_DATA, INDUSTRIES_DATA } from "@/lib/catalog";
import { HeroSection } from "@/components/marketing/HeroSection";
import { PricingSection } from "@/components/pricing/PricingSection";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  TrendingUp,
  Clock,
  AlertTriangle,
  Building2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let hero = {
    headline: "Smarter Hotel Operations. One Connected Platform.",
    subheadline:
      "Manage hotel operations, streamline guest services, simplify daily workflows, and gain better control of your property with RoomLifter.",
    primaryCta: "Book a Demo",
    secondaryCta: "Explore Features",
    imageUrl: "/brand/hero-dashboard.png",
    imageAlt: "RoomLifter Hotel Management SaaS Operations Dashboard",
  };

  try {
    const dbHero = await prisma.heroConfig.findUnique({ where: { id: "primary-hero" } });
    if (dbHero) hero = dbHero;
  } catch {
    // Fallback if database has not been seeded yet
  }

  return (
    <main>
      {/* 1. HERO SECTION */}
      <HeroSection
        headline={hero.headline}
        subheadline={hero.subheadline}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        imageUrl={hero.imageUrl}
        imageAlt={hero.imageAlt}
      />

      {/* 2. PLATFORM ARCHITECTURE CREDIBILITY BAR */}
      <section className="border-b border-[#E0E3E7] bg-white py-8 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { label: "Unified Modules", value: "9 Core Engines" },
            { label: "Property Segments", value: "9 Hospitality Types" },
            { label: "Folio & POS Sync", value: "Real-Time Ledger" },
            { label: "Direct Reservations", value: "Zero Commission Engine" },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 border-[#4A2A8A] pl-4 dark:border-[#F3B639]">
              <div className="text-lg font-bold text-[#0E2D5E] dark:text-white">{stat.value}</div>
              <div className="text-xs text-[#45495E] dark:text-[#E0E3E7]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING SECTION */}
      <PricingSection />

      {/* 3. HOTEL MANAGEMENT CHALLENGES */}
      <section className="bg-white py-20 dark:bg-[#081A38]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
              Operational Bottlenecks
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0E2D5E] dark:text-white">
              Disconnected Tools Slow Down Every Shift
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Fragmented Front Desk & Housekeeping",
                desc: "When room status updates rely on phone calls or paper sheets, check-in delays build up and clean rooms sit unassigned.",
              },
              {
                title: "Unposted Restaurant & Room Charges",
                desc: "Separate restaurant POS terminals create manual posting errors and missed guest folio charges at checkout.",
              },
              {
                title: "Delayed End-of-Day Reconciliation",
                desc: "Manual night audits and scattered spreadsheets obscure daily occupancy, tax liabilities, and ingredient wastage.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-6 dark:border-white/15 dark:bg-[#0E2D5E]"
              >
                <AlertTriangle className="h-6 w-6 text-[#4A2A8A] dark:text-[#F3B639]" />
                <h3 className="mt-4 text-lg font-bold text-[#0E2D5E] dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. PLATFORM OVERVIEW & MAIN SOFTWARE MODULES */}
      <section className="border-y border-[#E0E3E7] bg-[#F7F8FC] py-20 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#12558B] dark:text-[#F3B639]">
              Connected Architecture
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0E2D5E] dark:text-white">
              Nine Purpose-Built Modules on One Shared Database
            </h2>
            <p className="mt-3 text-base text-[#45495E] dark:text-[#E0E3E7]">
              Every module shares live room, guest, menu, and financial records across your entire property.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES_DATA.map((mod) => (
              <Link
                key={mod.slug}
                href={`/features/${mod.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E0E3E7] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#12558B] hover:shadow-md dark:border-white/15 dark:bg-[#081A38] dark:hover:border-[#F3B639]"
              >
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
                    {mod.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0E2D5E] group-hover:text-[#12558B] dark:text-white dark:group-hover:text-[#F3B639]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
                    {mod.shortDesc}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#12558B] dark:text-[#F3B639]">
                  Explore Module <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. HOW ROOMLIFTER WORKS */}
      <section className="bg-white py-20 dark:bg-[#081A38]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
              End-to-End Operational Flow
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0E2D5E] dark:text-white">
              How RoomLifter Connects Daily Operations
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Capture Reservations",
                desc: "Direct web bookings and desk reservations sync immediately onto the visual Front Desk Grid.",
              },
              {
                step: "02",
                title: "Coordinate Turnovers",
                desc: "Housekeeping updates room cleaning status in real time so reception assigns ready rooms fast.",
              },
              {
                step: "03",
                title: "Unify Dining & Folios",
                desc: "FoodPOS, Multi-Kitchen KOT, and QR room dining post bills straight to active guest folios.",
              },
              {
                step: "04",
                title: "Audit & Grow",
                desc: "Close the day with automated Night Audit ledgers and track portfolio performance.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-6 dark:border-white/15 dark:bg-[#0E2D5E]"
              >
                <span className="text-sm font-bold text-[#12558B] dark:text-[#F3B639]">STEP {item.step}</span>
                <h3 className="mt-3 text-lg font-bold text-[#0E2D5E] dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 & 10. BENEFITS FOR HOTEL OWNERS & TEAMS */}
      <section className="border-y border-[#E0E3E7] bg-[#F7F8FC] py-20 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-[#0E2D5E] dark:text-white">
              Built for Property Owners, General Managers &amp; Shift Teams
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Clock,
                title: "Faster Front-Line Execution",
                desc: "Intuitive screens reduce training time for reception, housekeeping, and restaurant staff.",
              },
              {
                icon: ShieldCheck,
                title: "Tighter Financial & Stock Control",
                desc: "Night Audit verification and recipe-level inventory deductions protect profit margins.",
              },
              {
                icon: TrendingUp,
                title: "Commission-Free Direct Growth",
                desc: "Convert website traffic directly into confirmed stays with real-time inventory sync.",
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#081A38]"
                >
                  <Icon className="h-6 w-6 text-[#12558B] dark:text-[#F3B639]" />
                  <h3 className="mt-4 text-lg font-bold text-[#0E2D5E] dark:text-white">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. INDUSTRIES SERVED */}
      <section className="bg-white py-20 dark:bg-[#081A38]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
                Hospitality Segments
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#0E2D5E] dark:text-white">
                Configured for Every Property Type
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="flex items-center justify-between rounded-xl border border-[#E0E3E7] bg-[#F7F8FC] p-5 transition hover:border-[#12558B] dark:border-white/15 dark:bg-[#0E2D5E] dark:hover:border-[#F3B639]"
              >
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-[#12558B] dark:text-[#F3B639]" />
                  <span className="font-bold text-[#0E2D5E] dark:text-white">{ind.title}</span>
                </div>
                <ArrowRight className="h-4 w-4 text-[#45495E] dark:text-[#E0E3E7]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. HOMEPAGE FAQ PREVIEW */}
      <section className="border-t border-[#E0E3E7] bg-[#F7F8FC] py-20 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0E2D5E] dark:text-white">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-4">
            {[
              {
                q: "Can we adopt only specific modules such as Front Desk & Housekeeping first?",
                a: "Yes. RoomLifter is modular so you can begin with core Front Desk, Housekeeping, and Night Audit tools and activate FoodPOS, QR Dining, or Multi-Property CRS as needed.",
              },
              {
                q: "Does Native FoodPOS post restaurant bills directly to hotel room folios?",
                a: "Yes. FoodPOS, Multi-Kitchen KOT, and In-Room Dining share the same guest database, allowing verified room-folio transfers without manual re-entry.",
              },
              {
                q: "How do we get a tailored walkthrough for our property?",
                a: "Use the Book Demo page to share your property type, room count, and required modules, and our team will schedule a tailored session.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#081A38]"
              >
                <h3 className="text-base font-bold text-[#0E2D5E] dark:text-white">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FINAL BOOK DEMO CTA */}
      <section className="bg-[#0E2D5E] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">Ready to Modernize Your Property Operations?</h2>
            <p className="mt-2 text-sm text-[#E0E3E7]">
              See how RoomLifter connects Front Desk, Housekeeping, Dining POS, and Direct Bookings in one platform.
            </p>
          </div>
          <Link
            href="/book-demo"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F3B639] px-7 py-3.5 text-sm font-bold text-[#0E2D5E] transition hover:bg-[#F7D481]"
          >
            Book Your Demo <CheckCircle2 className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
