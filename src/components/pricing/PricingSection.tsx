"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import {
  ROOM_TIERS,
  BILLING_CYCLES,
  calculatePricing,
  formatINR,
  type RoomTierId,
  type BillingCycleId,
} from "@/lib/pricing";

export function PricingSection() {
  const [selectedTier, setSelectedTier] = useState<RoomTierId>("11-25");
  const [selectedCycle, setSelectedCycle] = useState<BillingCycleId>("12m");
  const [customRooms, setCustomRooms] = useState<number>(120);
  const [tableOpen, setTableOpen] = useState<boolean>(true);

  const calc = calculatePricing(selectedTier, selectedCycle, customRooms);

  const handleCustomRoomsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setCustomRooms(Number.isNaN(val) ? 101 : val);
  };

  const handleCustomRoomsBlur = () => {
    if (customRooms < 101) {
      setCustomRooms(101);
    }
  };

  return (
    <section
      id="pricing"
      className="border-b border-[#E0E3E7] bg-[#F7F8FC] py-16 text-[#0E2D5E] dark:border-white/15 dark:bg-[#081A38] dark:text-white lg:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
            TRANSPARENT PRICING
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
            Simple, Transparent Pricing for Every Property
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
            Choose your property size and billing plan. Get the right hotel management solution
            with transparent pricing and no hidden surprises.
          </p>
        </div>

        {/* Step 1: Select Property Size */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2D5E] dark:text-[#F7D481]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0E2D5E] text-[11px] font-bold text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]">
              1
            </span>
            Select Property Size
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
            {ROOM_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTier;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${isSelected
                    ? "border-[#0E2D5E] bg-[#0E2D5E] text-white shadow-sm dark:border-[#F3B639] dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                    : "border-[#E0E3E7] bg-white text-[#0E2D5E] hover:border-[#12558B] dark:border-white/15 dark:bg-[#0E2D5E] dark:text-white dark:hover:border-[#F3B639]/60"
                    }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>

          {selectedTier === "101+" && (
            <div className="mx-auto mt-4 max-w-md rounded-xl border border-[#E0E3E7] bg-white p-3.5 text-left shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="custom-room-count"
                  className="text-xs font-semibold text-[#0E2D5E] dark:text-white"
                >
                  Exact Number of Rooms (min. 101):
                </label>
                <input
                  id="custom-room-count"
                  type="number"
                  min={101}
                  value={customRooms}
                  onChange={handleCustomRoomsChange}
                  onBlur={handleCustomRoomsBlur}
                  className="w-24 rounded-lg border border-[#E0E3E7] bg-[#F7F8FC] px-3 py-1.5 text-sm font-bold text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white dark:focus:border-[#F3B639]"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-[#45495E] dark:text-[#E0E3E7]/80">
                ₹6,999 + ({Math.max(0, calc.effectiveRooms - 100)} rooms above 100 × ₹20) ={" "}
                {formatINR(calc.standardMonthly)}/month
              </p>
            </div>
          )}
        </div>

        {/* Step 2: Choose Billing Cycle */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2D5E] dark:text-[#F7D481]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0E2D5E] text-[11px] font-bold text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]">
              2
            </span>
            Choose Billing Cycle
          </div>
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#E0E3E7] bg-white p-1.5 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
            {BILLING_CYCLES.map((cycle) => {
              const isSelected = cycle.id === selectedCycle;
              return (
                <button
                  key={cycle.id}
                  type="button"
                  onClick={() => setSelectedCycle(cycle.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${isSelected
                    ? "bg-[#12558B] text-white shadow-sm dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                    : "text-[#0E2D5E] hover:bg-[#F7F8FC] dark:text-white dark:hover:bg-white/10"
                    }`}
                >
                  {cycle.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F3B639] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0E2D5E] shadow-sm">
                      Best Value
                    </span>
                  )}
                  <span>{cycle.label}</span>{" "}
                  <span
                    className={`font-bold ${isSelected
                      ? "text-[#F7D481] dark:text-[#0E2D5E]"
                      : "text-[#12558B] dark:text-[#F3B639]"
                      }`}
                  >
                    {cycle.discountLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Pricing Summary Card */}
        <div className="relative mt-16 sm:mt-20">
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
              className="pointer-events-none absolute -left-2 -right-2 -top-[28px] z-20 h-auto w-[calc(100%+1rem)] max-w-none select-none object-contain drop-shadow-[0_4px_8px_rgba(14,45,94,0.18)] sm:-left-2.5 sm:-right-2.5 sm:-top-[46px] sm:w-[calc(100%+1.25rem)]"
            />

            <div className="overflow-hidden rounded-[21px] bg-white transition-all duration-200 dark:bg-[#0E2D5E]">
              {/* Card Header (Red) */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#C41E2A] px-6 pb-4 pt-8 text-white dark:bg-[#9E1822] sm:px-8 sm:pb-5 sm:pt-11">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#F7D481]">
                  {calc.tier.category}
                </div>
                <div className="mt-0.5 text-lg font-bold sm:text-xl">
                  {selectedTier === "101+" ? `${calc.effectiveRooms} Rooms` : calc.tier.label} •{" "}
                  {calc.cycle.label} Plan
                </div>
              </div>
              <span className="rounded-full bg-[#F3B639] px-3.5 py-1 text-xs font-bold text-[#0E2D5E]">
                You Save {formatINR(calc.savings)}
              </span>
            </div>

            {/* Card Body */}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Price & Breakdown */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#45495E] dark:text-[#E0E3E7]">
                  <span>Standard Rate:</span>
                  <span className="line-through">{formatINR(calc.standardMonthly)}/mo</span>
                  <span className="rounded-full bg-[#12558B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#12558B] dark:bg-[#F3B639]/20 dark:text-[#F3B639]">
                    {calc.cycle.discountLabel}
                  </span>
                </div>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-[#12558B] dark:text-[#F3B639] sm:text-5xl">
                    {formatINR(calc.discountedMonthly)}
                  </span>
                  <span className="text-sm font-medium text-[#45495E] dark:text-[#E0E3E7]">
                    / month
                  </span>
                </div>

                <div className="mt-6 space-y-2 border-t border-[#E0E3E7] pt-4 text-xs dark:border-white/15 sm:text-sm">
                  <div className="flex justify-between text-[#45495E] dark:text-[#E0E3E7]">
                    <span>Upfront Total ({calc.cycle.months} months, excl. GST):</span>
                    <span className="font-semibold text-[#0E2D5E] dark:text-white">
                      {formatINR(calc.planSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#45495E] dark:text-[#E0E3E7]">
                    <span>GST (18%):</span>
                    <span className="font-semibold text-[#0E2D5E] dark:text-white">
                      {formatINR(calc.gst)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm font-bold text-[#0E2D5E] dark:text-white sm:text-base">
                    <span>Total Payable (incl. 18% GST):</span>
                    <span>{formatINR(calc.finalPayable)}</span>
                  </div>
                </div>
              </div>

              {/* Right: Free Features & CTAs */}
              <div className="space-y-3 lg:col-span-5">
                <div className="flex items-center gap-3 rounded-xl border border-[#12558B]/20 bg-[#12558B]/5 px-4 py-3 text-xs font-bold text-[#0E2D5E] dark:border-white/15 dark:bg-white/5 dark:text-white sm:text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#12558B] text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Direct Booking Engine — FREE Forever</span>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#12558B]/20 bg-[#12558B]/5 px-4 py-3 text-xs font-bold text-[#0E2D5E] dark:border-white/15 dark:bg-white/5 dark:text-white sm:text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#12558B] text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Restaurant POS Module — FREE Forever</span>
                </div>

                <div className="pt-2 space-y-2.5">
                  <Link
                    href="/book-demo"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F3B639] px-5 py-3 text-sm font-bold text-[#0E2D5E] shadow-sm transition hover:bg-[#F7D481]"
                  >
                    Start Free Trial
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-[#E0E3E7] bg-white px-5 py-3 text-sm font-semibold text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    Get Instant Quote
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Collapsible Comparison Table */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E0E3E7] bg-white shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
          <button
            type="button"
            onClick={() => setTableOpen((prev) => !prev)}
            aria-expanded={tableOpen}
            className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-bold text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:text-white dark:hover:bg-white/5"
          >
            <span>Compare All 5 Room Tiers at a Glance</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${tableOpen ? "rotate-180" : ""}`}
            />
          </button>

          {tableOpen && (
            <div className="border-t border-[#E0E3E7] dark:border-white/15">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#E0E3E7] bg-[#F7F8FC] text-[#45495E] dark:border-white/15 dark:bg-[#081A38] dark:text-[#E0E3E7]">
                      <th className="px-5 py-3.5 font-semibold">Room Tier</th>
                      <th className="px-5 py-3.5 font-semibold">Standard / Month</th>
                      <th className="px-5 py-3.5 font-semibold">3 Months (50% Off)</th>
                      <th className="px-5 py-3.5 font-semibold">6 Months (60% Off)</th>
                      <th className="bg-[#12558B]/10 px-5 py-3.5 font-bold text-[#12558B] dark:bg-[#F3B639]/15 dark:text-[#F3B639]">
                        1 Year (70% Off)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0E3E7] dark:divide-white/10">
                    {ROOM_TIERS.map((tier) => {
                      const isRowSelected = tier.id === selectedTier;
                      const c3 = calculatePricing(tier.id, "3m", customRooms);
                      const c6 = calculatePricing(tier.id, "6m", customRooms);
                      const c12 = calculatePricing(tier.id, "12m", customRooms);
                      const isCustom = tier.id === "101+";

                      return (
                        <tr
                          key={tier.id}
                          className={`transition ${isRowSelected
                            ? "bg-[#12558B]/5 dark:bg-white/10"
                            : "hover:bg-[#F7F8FC] dark:hover:bg-white/5"
                            }`}
                        >
                          <td className="px-5 py-3.5 font-bold text-[#0E2D5E] dark:text-white">
                            {tier.label}
                          </td>
                          <td className="px-5 py-3.5 text-[#45495E] dark:text-[#E0E3E7]">
                            {isCustom
                              ? `${formatINR(tier.baseMonthlyPrice)} + ₹20/rm`
                              : formatINR(c3.standardMonthly)}
                          </td>
                          <td className="px-5 py-3.5 font-medium text-[#0E2D5E] dark:text-white">
                            {isCustom ? "50% Off Total" : `${formatINR(c3.discountedMonthly)}/mo`}
                          </td>
                          <td className="px-5 py-3.5 font-medium text-[#0E2D5E] dark:text-white">
                            {isCustom ? "60% Off Total" : `${formatINR(c6.discountedMonthly)}/mo`}
                          </td>
                          <td className="bg-[#12558B]/5 px-5 py-3.5 font-bold text-[#12558B] dark:bg-[#F3B639]/10 dark:text-[#F3B639]">
                            {isCustom ? "70% Off Total" : `${formatINR(c12.discountedMonthly)}/mo`}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-[#E0E3E7] bg-[#F7F8FC] px-5 py-3 text-xs text-[#45495E] dark:border-white/15 dark:bg-[#081A38] dark:text-[#E0E3E7]/80">
                All plans include Direct Booking Engine and Restaurant POS FREE forever. 18% GST
                applies to the final invoice.
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
