"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  Check,
  FileText,
  Globe,
  Layers,
  Minus,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import {
  BILLING_CYCLES,
  ROOM_TIERS,
  calculatePricing,
  formatINR,
  type BillingCycleId,
  type RoomTierId,
} from "@/lib/pricing";

function getTierForRoomCount(rooms: number): RoomTierId {
  if (rooms <= 10) return "1-10";
  if (rooms <= 25) return "11-25";
  if (rooms <= 50) return "26-50";
  if (rooms <= 100) return "51-100";
  return "101+";
}

interface ComparisonRow {
  feature: string;
  values: [boolean | string, boolean | string, boolean | string, boolean | string, boolean | string];
}

interface ComparisonGroup {
  category: string;
  rows: ComparisonRow[];
}

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    category: "PMS Operations",
    rows: [
      { feature: "Core Property Configuration", values: [true, true, true, true, true] },
      { feature: "Multi-Property Central Management", values: ["On Request", "On Request", "On Request", true, true] },
      { feature: "Role-Based Staff Permissions", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Front Desk & Guest Management",
    rows: [
      { feature: "Visual Room Calendar & Tape Chart", values: [true, true, true, true, true] },
      { feature: "Quick Check-In, Check-Out & Transfers", values: [true, true, true, true, true] },
      { feature: "Unified Guest Folio & Profiles", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Housekeeping",
    rows: [
      { feature: "Real-Time Room Status Tracking", values: [true, true, true, true, true] },
      { feature: "Staff Task Assignment & Logs", values: [true, true, true, true, true] },
      { feature: "Out-of-Order Maintenance Blocking", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Finance & GST",
    rows: [
      { feature: "Tax / GST-Compliant Invoicing", values: [true, true, true, true, true] },
      { feature: "Night Audit & End-of-Day Closure", values: [true, true, true, true, true] },
      { feature: "Finance & Revenue Reporting", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Booking Engine (FREE Forever)",
    rows: [
      { feature: "Customer Booking Website", values: [true, true, true, true, true] },
      { feature: "Agency Portal", values: [true, true, true, true, true] },
      { feature: "Two-Step Mobile-Friendly Booking", values: [true, true, true, true, true] },
      { feature: "Dynamic Branding & 0% Commission", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Restaurant POS (FREE Forever)",
    rows: [
      { feature: "Restaurant & Outlet Billing", values: [true, true, true, true, true] },
      { feature: "Direct Room Folio Posting", values: [true, true, true, true, true] },
      { feature: "Tax-Ready & KOT-Ready Billing", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Growth & Distribution",
    rows: [
      { feature: "Spa Module", values: [true, true, true, true, true] },
      { feature: "Promotions & Loyalty Modules", values: [true, true, true, true, true] },
      { feature: "Add-on Management", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Integrations",
    rows: [
      { feature: "SiteMinder Integration", values: [true, true, true, true, true] },
      { feature: "RateTiger Integration", values: [true, true, true, true, true] },
    ],
  },
  {
    category: "Additional Services",
    rows: [
      { feature: "Dedicated Onboarding & Data Migration", values: ["On Request", "On Request", "On Request", "On Request", "On Request"] },
      { feature: "Custom Enterprise Quotations", values: [false, false, false, "On Request", true] },
    ],
  },
];

const CORE_PMS_FEATURES = [
  "Front Desk Management",
  "Housekeeping",
  "Guest Folio",
  "Tax/GST Management",
  "Finance Module",
  "Property Configuration",
];

const GROWTH_FEATURES = [
  "Spa Module",
  "Promotions and Loyalty Modules",
  "Add-on Management",
  "SiteMinder Integration",
  "RateTiger Integration",
];

const OPTIONAL_SERVICES = [
  {
    title: "Multi-Property Group Onboarding",
    desc: "Centralized setup, staff role governance, and rollout coordination across multiple hotel branches.",
  },
  {
    title: "Legacy Data Migration & Setup",
    desc: "Structured transfer of room categories, tariff plans, and guest records from existing spreadsheets or systems.",
  },
  {
    title: "Channel Manager Configuration",
    desc: "Guided integration setup for SiteMinder and RateTiger connections tailored to your property inventory.",
  },
];

export function PricingPageClient() {
  const [selectedTier, setSelectedTier] = useState<RoomTierId>("11-25");
  const [selectedCycle, setSelectedCycle] = useState<BillingCycleId>("12m");
  const [customRooms, setCustomRooms] = useState<number>(120);

  // Savings Calculator state (uses exact same calculatePricing engine)
  const [calcRooms, setCalcRooms] = useState<number>(25);
  const [calcCycle, setCalcCycle] = useState<BillingCycleId>("12m");

  const activeCalc = useMemo(
    () => calculatePricing(selectedTier, selectedCycle, customRooms),
    [selectedTier, selectedCycle, customRooms]
  );

  const savingsTierId = getTierForRoomCount(calcRooms);
  const savingsCalc = useMemo(
    () => calculatePricing(savingsTierId, calcCycle, Math.max(101, calcRooms)),
    [savingsTierId, calcCycle, calcRooms]
  );

  const handleCustomRoomsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    setCustomRooms(Number.isNaN(parsed) ? 101 : parsed);
  };

  const handleCustomRoomsBlur = () => {
    if (customRooms < 101) setCustomRooms(101);
  };

  return (
    <div className="space-y-20">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
          <Layers className="h-3.5 w-3.5" />
          Simple &amp; Transparent Pricing
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-5xl lg:leading-[1.12]">
          Transparent Pricing.{" "}
          <span className="text-[#12558B] dark:text-[#F3B639]">Powerful Hotel Management.</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-lg">
          Everything your property needs to manage operations, grow direct bookings, and simplify
          daily management — with transparent pricing and no hidden surprises.
        </p>
      </section>

      {/* TWO-STEP SELECTOR */}
      <section className="space-y-8">
        <div className="rounded-2xl border border-[#E0E3E7] bg-white p-6 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E] sm:p-8">
          <div className="space-y-7">
            {/* Step 1 */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2D5E] dark:text-[#F7D481]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0E2D5E] text-[11px] font-bold text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]">
                  1
                </span>
                Select Number of Rooms
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
                {ROOM_TIERS.map((tier) => {
                  const isActive = tier.id === selectedTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                        isActive
                          ? "border-[#0E2D5E] bg-[#0E2D5E] text-white shadow-sm dark:border-[#F3B639] dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                          : "border-[#E0E3E7] bg-[#F7F8FC] text-[#0E2D5E] hover:border-[#12558B] dark:border-white/15 dark:bg-[#081A38] dark:text-white dark:hover:border-[#F3B639]/60"
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>

              {selectedTier === "101+" && (
                <div className="mx-auto mt-4 max-w-md rounded-xl border border-[#E0E3E7] bg-[#F7F8FC] p-4 text-left dark:border-white/15 dark:bg-[#081A38]">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="pricing-custom-rooms"
                      className="text-xs font-semibold text-[#0E2D5E] dark:text-white"
                    >
                      Exact Number of Rooms (min. 101):
                    </label>
                    <input
                      id="pricing-custom-rooms"
                      type="number"
                      min={101}
                      value={customRooms}
                      onChange={handleCustomRoomsChange}
                      onBlur={handleCustomRoomsBlur}
                      className="w-24 rounded-lg border border-[#E0E3E7] bg-white px-3 py-1.5 text-sm font-bold text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#0E2D5E] dark:text-white dark:focus:border-[#F3B639]"
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#45495E] dark:text-[#E0E3E7]/80">
                    Standard Monthly: ₹6,999 + ({Math.max(0, activeCalc.effectiveRooms - 100)} × ₹20)
                    = {formatINR(activeCalc.standardMonthly)}/month
                  </p>
                </div>
              )}
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2D5E] dark:text-[#F7D481]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0E2D5E] text-[11px] font-bold text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]">
                  2
                </span>
                Select Subscription Duration
              </div>
              <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-1.5 dark:border-white/15 dark:bg-[#081A38]">
                {BILLING_CYCLES.map((cycle) => {
                  const isActive = cycle.id === selectedCycle;
                  return (
                    <button
                      key={cycle.id}
                      type="button"
                      onClick={() => setSelectedCycle(cycle.id)}
                      className={`relative rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                        isActive
                          ? "bg-[#12558B] text-white shadow-sm dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                          : "text-[#0E2D5E] hover:bg-white dark:text-white dark:hover:bg-white/10"
                      }`}
                    >
                      {cycle.badge && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F3B639] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0E2D5E] shadow-sm">
                          Best Value
                        </span>
                      )}
                      <span>{cycle.label}</span>{" "}
                      <span
                        className={`font-bold ${
                          isActive
                            ? "text-[#F7D481] dark:text-[#0E2D5E]"
                            : "text-[#12558B] dark:text-[#F3B639]"
                        }`}
                      >
                        — {cycle.discountLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* FEATURED SELECTED PLAN CARD */}
        <div className="relative pt-10 sm:pt-14">
          {/* Thin Green & White Candy-Cane Border Wrapper */}
          <div
            className="relative rounded-[28px] p-[7px] shadow-[0_18px_45px_rgba(14,45,94,0.16)] sm:p-[8px] dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #0b7a1f 0px, #0b7a1f 14px, #ffffff 14px, #ffffff 28px)",
            }}
          >
            {/* Exact Extracted Snow Cap Sitting Along Top Edge */}
            <img
              src="/promo/pricing-snow-cap.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -right-2 -top-[28px] z-20 h-auto w-[calc(100%+1rem)] max-w-none select-none object-contain drop-shadow-[0_4px_8px_rgba(14,45,94,0.18)] sm:-left-2.5 sm:-right-2.5 sm:-top-[54px] sm:w-[calc(100%+1.25rem)]"
            />

            <div className="overflow-hidden rounded-[21px] bg-white transition-all duration-200 dark:bg-[#0E2D5E]">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#C41E2A] px-6 pb-4 pt-8 text-white dark:bg-[#9E1822] sm:px-8 sm:pb-5 sm:pt-12">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#F7D481]">
                {activeCalc.tier.category}
              </div>
              <h2 className="mt-0.5 text-lg font-bold sm:text-2xl">
                {selectedTier === "101+"
                  ? `${activeCalc.effectiveRooms} Rooms`
                  : activeCalc.tier.label}{" "}
                • {activeCalc.cycle.label} Plan
              </h2>
            </div>
            <span className="rounded-full bg-[#F3B639] px-3.5 py-1 text-xs font-bold text-[#0E2D5E]">
              Save {formatINR(activeCalc.savings)}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#45495E] dark:text-[#E0E3E7]">
                <span>Standard Monthly Price:</span>
                <span className="line-through">{formatINR(activeCalc.standardMonthly)}/mo</span>
                <span className="rounded-full bg-[#12558B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#12558B] dark:bg-[#F3B639]/20 dark:text-[#F3B639]">
                  {activeCalc.cycle.discountLabel}
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-[#12558B] dark:text-[#F3B639] sm:text-5xl">
                  {formatINR(activeCalc.discountedMonthly)}
                </span>
                <span className="text-sm font-medium text-[#45495E] dark:text-[#E0E3E7]">
                  / month (excl. GST)
                </span>
              </div>

              <div className="mt-6 space-y-2 border-t border-[#E0E3E7] pt-4 text-xs dark:border-white/15 sm:text-sm">
                <div className="flex justify-between text-[#45495E] dark:text-[#E0E3E7]">
                  <span>Upfront Subscription Subtotal ({activeCalc.cycle.months} months, excl. GST):</span>
                  <span className="font-semibold text-[#0E2D5E] dark:text-white">
                    {formatINR(activeCalc.planSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#45495E] dark:text-[#E0E3E7]">
                  <span>GST (18%):</span>
                  <span className="font-semibold text-[#0E2D5E] dark:text-white">
                    {formatINR(activeCalc.gst)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E0E3E7] pt-2 text-sm font-bold text-[#0E2D5E] dark:border-white/15 dark:text-white sm:text-base">
                  <span>Total Payable (incl. 18% GST):</span>
                  <span>{formatINR(activeCalc.finalPayable)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="space-y-2 text-xs text-[#45495E] dark:text-[#E0E3E7] sm:text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#0E2D5E] dark:text-white">
                  <Check className="h-4 w-4 text-[#12558B] dark:text-[#F3B639]" />
                  Direct Booking Engine — FREE Forever
                </div>
                <div className="flex items-center gap-2 font-semibold text-[#0E2D5E] dark:text-white">
                  <Check className="h-4 w-4 text-[#12558B] dark:text-[#F3B639]" />
                  Restaurant POS — FREE Forever
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#12558B] dark:text-[#F3B639]" />
                  Core PMS, Housekeeping, Folio &amp; GST Billing
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#12558B] dark:text-[#F3B639]" />
                  SiteMinder &amp; RateTiger Integration Ready
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <Link
                  href="/book-demo"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F3B639] px-5 py-3 text-sm font-bold text-[#0E2D5E] shadow-sm transition hover:bg-[#F7D481]"
                >
                  Book a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-[#E0E3E7] bg-white px-5 py-3 text-sm font-semibold text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                  Get Official Quotation
                </Link>
              </div>
            </div>
          </div>
          </div>
        </div>
        </div>

        {/* ALL 5 TIER QUICK-SELECT CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ROOM_TIERS.map((tier) => {
            const c = calculatePricing(tier.id, selectedCycle, customRooms);
            const isSelected = tier.id === selectedTier;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition ${
                  isSelected
                    ? "border-[#12558B] bg-[#12558B]/5 shadow-md dark:border-[#F3B639] dark:bg-[#0E2D5E]"
                    : "border-[#E0E3E7] bg-white hover:border-[#12558B]/50 dark:border-white/15 dark:bg-[#0E2D5E]/70 dark:hover:border-white/30"
                }`}
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#12558B] dark:text-[#F7D481]">
                    {tier.category}
                  </div>
                  <div className="mt-1 text-base font-bold text-[#0E2D5E] dark:text-white">
                    {tier.label}
                  </div>
                  <div className="mt-3 text-xs text-[#45495E] line-through dark:text-[#E0E3E7]/60">
                    {tier.id === "101+"
                      ? `${formatINR(tier.baseMonthlyPrice)}+ /mo`
                      : `${formatINR(c.standardMonthly)}/mo`}
                  </div>
                  <div className="mt-0.5 text-2xl font-extrabold text-[#0E2D5E] dark:text-white">
                    {formatINR(c.discountedMonthly)}
                    <span className="text-xs font-medium text-[#45495E] dark:text-[#E0E3E7]">
                      /mo
                    </span>
                  </div>
                </div>
                <div className="mt-4 border-t border-[#E0E3E7] pt-3 text-[11px] font-medium text-[#45495E] dark:border-white/10 dark:text-[#E0E3E7]/85">
                  {formatINR(c.planSubtotal)} excl. GST ({c.cycle.label})
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FREE FOREVER MODULES */}
      <section>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
            <Sparkles className="h-3.5 w-3.5" />
            Included at Zero Extra Cost
          </span>
          <h2 className="mt-3 text-2xl font-bold text-[#0E2D5E] dark:text-white sm:text-3xl">
            Two Powerful Web Modules — FREE Forever
          </h2>
          <p className="mt-2 text-sm text-[#45495E] dark:text-[#E0E3E7]">
            Included directly in your RoomLifter web platform with every room tier.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#12558B]/25 bg-white p-7 shadow-sm dark:border-[#F3B639]/30 dark:bg-[#0E2D5E]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#12558B]/10 text-[#12558B] dark:bg-white/10 dark:text-[#F3B639]">
                <Globe className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-[#F3B639] px-3 py-1 text-xs font-bold text-[#0E2D5E]">
                FREE Forever
              </span>
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#0E2D5E] dark:text-white">
              Direct Booking Engine
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#45495E] dark:text-[#E0E3E7]">
              {[
                "Customer booking website",
                "Agency portal",
                "Mobile-friendly two-step booking experience",
                "Dynamic branding",
                "0% booking commission",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#12558B] dark:text-[#F3B639]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#12558B]/25 bg-white p-7 shadow-sm dark:border-[#F3B639]/30 dark:bg-[#0E2D5E]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#12558B]/10 text-[#12558B] dark:bg-white/10 dark:text-[#F3B639]">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-[#F3B639] px-3 py-1 text-xs font-bold text-[#0E2D5E]">
                FREE Forever
              </span>
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#0E2D5E] dark:text-white">
              Restaurant POS
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#45495E] dark:text-[#E0E3E7]">
              {[
                "Restaurant and outlet billing",
                "Direct room folio posting",
                "Tax-ready billing",
                "KOT-ready billing",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#12558B] dark:text-[#F3B639]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ADDITIONAL INCLUDED FEATURES */}
      <section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[#0E2D5E] dark:text-white sm:text-3xl">
            Additional Included Features
          </h2>
          <p className="mt-2 text-sm text-[#45495E] dark:text-[#E0E3E7]">
            Included with your subscription at no extra module cost.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E0E3E7] bg-white p-7 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-[#12558B] dark:text-[#F7D481]">
              <Building2 className="h-4 w-4" />
              Core PMS Operations
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CORE_PMS_FEATURES.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F7F8FC] px-3.5 py-3 text-sm font-medium text-[#0E2D5E] dark:bg-[#081A38] dark:text-white"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#12558B] dark:text-[#F3B639]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E0E3E7] bg-white p-7 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-[#12558B] dark:text-[#F7D481]">
              <ShieldCheck className="h-4 w-4" />
              Growth &amp; Distribution
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {GROWTH_FEATURES.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F7F8FC] px-3.5 py-3 text-sm font-medium text-[#0E2D5E] dark:bg-[#081A38] dark:text-white"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#12558B] dark:text-[#F3B639]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADD-ONS & EXTRA SERVICES */}
      <section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[#0E2D5E] dark:text-white sm:text-3xl">
            Add-ons &amp; Extra Services
          </h2>
          <p className="mt-2 text-sm text-[#45495E] dark:text-[#E0E3E7]">
            Optional rollout and enterprise services quoted based on your property scope.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OPTIONAL_SERVICES.map((svc) => (
            <div
              key={svc.title}
              className="flex flex-col justify-between rounded-2xl border border-[#E0E3E7] bg-white p-6 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]"
            >
              <div>
                <h3 className="text-base font-bold text-[#0E2D5E] dark:text-white">{svc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
                  {svc.desc}
                </p>
              </div>
              <div className="mt-5 border-t border-[#E0E3E7] pt-4 dark:border-white/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#12558B] hover:underline dark:text-[#F3B639]"
                >
                  Contact for quotation
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OFFICIAL QUOTATION & ONBOARDING */}
      <section className="rounded-2xl border border-[#E0E3E7] bg-[#0E2D5E] p-8 text-white shadow-lg sm:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#F7D481]">
            <FileText className="h-3.5 w-3.5" />
            Management Approval Ready
          </div>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
            Need an Official Quotation for Management Approval?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E0E3E7] sm:text-base">
            Share your property room count and preferred billing duration. Our team will prepare an
            itemized GST-compliant proposal for your ownership or management review.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F3B639] px-7 py-3.5 text-sm font-bold text-[#0E2D5E] transition hover:bg-[#F7D481]"
            >
              Get Official Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Request a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* COMPARISON MATRIX */}
      <section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[#0E2D5E] dark:text-white sm:text-3xl">
            Compare All RoomLifter Plans &amp; Modules
          </h2>
          <p className="mt-2 text-sm text-[#45495E] dark:text-[#E0E3E7]">
            Explore the features and capabilities included in every RoomLifter subscription.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E0E3E7] bg-white shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E0E3E7] bg-[#F7F8FC] dark:border-white/15 dark:bg-[#081A38]">
                  <th className="sticky left-0 z-10 bg-[#F7F8FC] px-5 py-4 font-bold text-[#0E2D5E] dark:bg-[#081A38] dark:text-white">
                    Feature / Module
                  </th>
                  {ROOM_TIERS.map((tier) => {
                    const c = calculatePricing(tier.id, selectedCycle, customRooms);
                    const isSelected = tier.id === selectedTier;
                    return (
                      <th
                        key={tier.id}
                        className={`px-4 py-4 text-center ${
                          isSelected
                            ? "bg-[#12558B]/10 text-[#12558B] dark:bg-[#F3B639]/15 dark:text-[#F3B639]"
                            : "text-[#0E2D5E] dark:text-white"
                        }`}
                      >
                        <div className="font-bold">{tier.label}</div>
                        <div className="mt-0.5 text-xs font-semibold opacity-90">
                          {formatINR(c.discountedMonthly)}/mo
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_GROUPS.map((group) => (
                  <React.Fragment key={group.category}>
                    <tr className="border-y border-[#E0E3E7] bg-[#F7F8FC]/70 dark:border-white/10 dark:bg-[#081A38]/70">
                      <td
                        colSpan={6}
                        className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:text-[#F7D481]"
                      >
                        {group.category}
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-[#E0E3E7]/70 transition hover:bg-[#F7F8FC] dark:border-white/10 dark:hover:bg-white/5"
                      >
                        <td className="sticky left-0 z-10 bg-white px-5 py-3 font-medium text-[#0E2D5E] dark:bg-[#0E2D5E] dark:text-white">
                          {row.feature}
                        </td>
                        {row.values.map((val, idx) => {
                          const tier = ROOM_TIERS[idx];
                          const isSelected = tier.id === selectedTier;
                          return (
                            <td
                              key={tier.id}
                              className={`px-4 py-3 text-center ${
                                isSelected ? "bg-[#12558B]/5 dark:bg-[#F3B639]/10" : ""
                              }`}
                            >
                              {val === true ? (
                                <Check className="mx-auto h-4 w-4 text-[#12558B] dark:text-[#F3B639]" />
                              ) : val === false ? (
                                <Minus className="mx-auto h-4 w-4 text-[#45495E]/40 dark:text-[#E0E3E7]/30" />
                              ) : (
                                <span className="text-[11px] font-semibold text-[#45495E] dark:text-[#E0E3E7]">
                                  {val}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[#E0E3E7] bg-[#F7F8FC] px-5 py-3 text-xs text-[#45495E] dark:border-white/15 dark:bg-[#081A38] dark:text-[#E0E3E7]/80">
            All subscription prices are exclusive of 18% GST. Direct Booking Engine and Restaurant
            POS are included FREE forever as web modules across all tiers.
          </div>
        </div>
      </section>

      {/* INTERACTIVE MONTHLY SAVINGS CALCULATOR */}
      <section className="rounded-2xl border border-[#E0E3E7] bg-white p-6 shadow-md dark:border-white/15 dark:bg-[#0E2D5E] sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#12558B]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:bg-white/10 dark:text-[#F7D481]">
            <Calculator className="h-3.5 w-3.5" />
            Savings Estimator
          </div>
          <h2 className="mt-3 text-2xl font-bold text-[#0E2D5E] dark:text-white sm:text-3xl">
            Calculate Your Estimated Monthly Savings
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Controls */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-[#0E2D5E] dark:text-white">
                <label htmlFor="savings-room-slider">Number of Rooms</label>
                <span className="rounded-lg bg-[#12558B]/10 px-3 py-1 text-sm font-bold text-[#12558B] dark:bg-[#F3B639]/20 dark:text-[#F3B639]">
                  {calcRooms} Rooms ({savingsCalc.tier.label})
                </span>
              </div>
              <input
                id="savings-room-slider"
                type="range"
                min={1}
                max={200}
                value={calcRooms}
                onChange={(e) => setCalcRooms(parseInt(e.target.value, 10))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E0E3E7] accent-[#12558B] dark:bg-[#081A38] dark:accent-[#F3B639]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#45495E] dark:text-[#E0E3E7]/75">
                <span>1</span>
                <span>50</span>
                <span>100</span>
                <span>150</span>
                <span>200 Rooms</span>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-[#0E2D5E] dark:text-white">
                Subscription Duration
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {BILLING_CYCLES.map((cycle) => {
                  const isActive = cycle.id === calcCycle;
                  return (
                    <button
                      key={cycle.id}
                      type="button"
                      onClick={() => setCalcCycle(cycle.id)}
                      className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition sm:text-sm ${
                        isActive
                          ? "border-[#12558B] bg-[#12558B] text-white dark:border-[#F3B639] dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                          : "border-[#E0E3E7] bg-[#F7F8FC] text-[#0E2D5E] hover:border-[#12558B] dark:border-white/15 dark:bg-[#081A38] dark:text-white"
                      }`}
                    >
                      <div>{cycle.label}</div>
                      <div className="text-[11px] opacity-90">{cycle.discountLabel}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between rounded-xl bg-[#F7F8FC] px-4 py-3 text-xs text-[#45495E] dark:bg-[#081A38] dark:text-[#E0E3E7] sm:text-sm">
              <span>Standard Monthly Price</span>
              <span className="font-bold text-[#0E2D5E] line-through dark:text-white">
                {formatINR(savingsCalc.standardMonthly)}/mo
              </span>
            </div>
          </div>

          {/* Outputs */}
          <div className="rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-6 dark:border-white/15 dark:bg-[#081A38] lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-[#0E2D5E]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#45495E] dark:text-[#E0E3E7]/80">
                  Discounted Monthly
                </div>
                <div className="mt-1 text-2xl font-extrabold text-[#12558B] dark:text-[#F3B639]">
                  {formatINR(savingsCalc.discountedMonthly)}
                </div>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-[#0E2D5E]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#45495E] dark:text-[#E0E3E7]/80">
                  Monthly Savings
                </div>
                <div className="mt-1 text-2xl font-extrabold text-[#0E2D5E] dark:text-white">
                  {formatINR(savingsCalc.standardMonthly - savingsCalc.discountedMonthly)}
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2 border-t border-[#E0E3E7] pt-4 text-xs dark:border-white/15 sm:text-sm">
              <div className="flex justify-between text-[#45495E] dark:text-[#E0E3E7]">
                <span>Total Savings ({savingsCalc.cycle.label})</span>
                <span className="font-bold text-[#12558B] dark:text-[#F3B639]">
                  {formatINR(savingsCalc.savings)}
                </span>
              </div>
              <div className="flex justify-between text-[#45495E] dark:text-[#E0E3E7]">
                <span>Subscription Subtotal (excl. GST)</span>
                <span className="font-semibold text-[#0E2D5E] dark:text-white">
                  {formatINR(savingsCalc.planSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#45495E] dark:text-[#E0E3E7]">
                <span>GST (18%)</span>
                <span className="font-semibold text-[#0E2D5E] dark:text-white">
                  {formatINR(savingsCalc.gst)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E0E3E7] pt-2 text-base font-bold text-[#0E2D5E] dark:border-white/15 dark:text-white">
                <span>GST-Inclusive Total</span>
                <span>{formatINR(savingsCalc.finalPayable)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
