"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Check, Minus, Calculator } from "lucide-react";

export interface PlanDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  billingNote: string;
  includedModules: string[];
  keyFeatures: string[];
  propertyFit: string;
  isRecommended: boolean;
}

export interface AddonDTO {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  availability: string;
}

export interface ComparisonCategoryDTO {
  id: string;
  name: string;
  rows: {
    id: string;
    featureName: string;
    description: string | null;
    planValues: Record<string, boolean | string>;
  }[];
}

export interface CalcConfigDTO {
  isEnabled: boolean;
  baseIncludedRooms: number;
  extraRoomMonthly: number;
}

export function PricingExperience({
  plans,
  addons,
  comparison,
  calcConfig,
}: {
  plans: PlanDTO[];
  addons: AddonDTO[];
  comparison: ComparisonCategoryDTO[];
  calcConfig: CalcConfigDTO | null;
}) {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [selectedPlanSlug, setSelectedPlanSlug] = useState<string>(plans[0]?.slug || "");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [roomCount, setRoomCount] = useState<number>(25);

  const activePlan = plans.find((p) => p.slug === selectedPlanSlug) || plans[0];

  const estimatedTotal = useMemo(() => {
    if (!activePlan) return null;
    const baseRate = billing === "annual" ? activePlan.annualPrice : activePlan.monthlyPrice;
    if (baseRate === null) return null;

    const addonRate = selectedAddons.reduce((sum, id) => {
      const addon = addons.find((a) => a.id === id);
      if (!addon) return sum;
      const price = billing === "annual" ? addon.annualPrice : addon.monthlyPrice;
      return sum + (price ?? 0);
    }, 0);

    const extraRooms = calcConfig ? Math.max(0, roomCount - calcConfig.baseIncludedRooms) : 0;
    const roomSurcharge = calcConfig ? extraRooms * calcConfig.extraRoomMonthly : 0;

    return baseRate + addonRate + roomSurcharge;
  }, [activePlan, billing, selectedAddons, addons, roomCount, calcConfig]);

  return (
    <div className="space-y-20">
      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-xl border border-[#E0E3E7] bg-white p-1 dark:border-white/15 dark:bg-[#0E2D5E]">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
              billing === "monthly"
                ? "bg-[#0E2D5E] text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                : "text-[#45495E] dark:text-[#E0E3E7]"
            }`}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
              billing === "annual"
                ? "bg-[#0E2D5E] text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                : "text-[#45495E] dark:text-[#E0E3E7]"
            }`}
          >
            Annual Billing
          </button>
        </div>
      </div>

      {/* Pricing Plan Cards */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {plans.map((plan) => {
          const price = billing === "annual" ? plan.annualPrice : plan.monthlyPrice;
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 transition ${
                plan.isRecommended
                  ? "border-[#4A2A8A] bg-white shadow-lg dark:border-[#F3B639] dark:bg-[#133770]"
                  : "border-[#E0E3E7] bg-white dark:border-white/15 dark:bg-[#0E2D5E]"
              }`}
            >
              {plan.isRecommended && (
                <span className="absolute -top-3.5 left-6 rounded-full bg-[#4A2A8A] px-3.5 py-1 text-xs font-bold text-white dark:bg-[#F3B639] dark:text-[#0E2D5E]">
                  Recommended
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-[#0E2D5E] dark:text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-[#45495E] dark:text-[#E0E3E7]">{plan.description}</p>

                <div className="mt-6 border-b border-[#E0E3E7] pb-6 dark:border-white/15">
                  {price !== null ? (
                    <>
                      <span className="text-3xl font-bold text-[#0E2D5E] dark:text-white">
                        ${price.toLocaleString()}
                      </span>
                      <span className="ml-2 text-xs text-[#45495E] dark:text-[#E0E3E7]">{plan.billingNote}</span>
                    </>
                  ) : (
                    <span className="text-xl font-bold text-[#12558B] dark:text-[#F3B639]">
                      Custom Property Quote
                    </span>
                  )}
                </div>

                <div className="mt-6 space-y-2.5">
                  {plan.keyFeatures.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-[#45495E] dark:text-[#E0E3E7]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#12558B] dark:text-[#F3B639]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/book-demo"
                className={`mt-8 block rounded-lg py-3 text-center text-sm font-bold transition ${
                  plan.isRecommended
                    ? "bg-[#F3B639] text-[#0E2D5E] hover:bg-[#F7D481]"
                    : "bg-[#0E2D5E] text-white hover:bg-[#12558B] dark:bg-white/10 dark:hover:bg-white/20"
                }`}
              >
                Request Plan Demo
              </Link>
            </div>
          );
        })}
      </section>

      {/* Add-on Modules */}
      {addons.length > 0 && (
        <section>
          <h2 className="mb-6 text-2xl font-bold text-[#0E2D5E] dark:text-white">Optional Add-On Modules</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {addons.map((addon) => {
              const price = billing === "annual" ? addon.annualPrice : addon.monthlyPrice;
              return (
                <div
                  key={addon.id}
                  className="rounded-xl border border-[#E0E3E7] bg-white p-5 dark:border-white/15 dark:bg-[#0E2D5E]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-[#0E2D5E] dark:text-white">{addon.name}</h3>
                    <span className="rounded-md bg-[#F7F8FC] px-2.5 py-1 text-xs font-semibold text-[#12558B] dark:bg-white/10 dark:text-[#F3B639]">
                      {price !== null ? `$${price}/mo` : "Configured"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{addon.description}</p>
                  <p className="mt-3 text-xs font-medium text-[#4A2A8A] dark:text-[#F7D481]">{addon.availability}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Property Fit Section */}
      {plans.length > 0 && (
        <section className="rounded-2xl border border-[#E0E3E7] bg-white p-7 dark:border-white/15 dark:bg-[#0E2D5E]">
          <h2 className="text-xl font-bold text-[#0E2D5E] dark:text-white">Which Plan Fits Your Property Type?</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {plans.map((p) => (
              <div key={p.id} className="rounded-xl bg-[#F7F8FC] p-4 dark:bg-[#081A38]">
                <h3 className="text-sm font-bold text-[#12558B] dark:text-[#F3B639]">{p.name}</h3>
                <p className="mt-1.5 text-xs text-[#45495E] dark:text-[#E0E3E7]">{p.propertyFit}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Pricing Calculator */}
      {calcConfig?.isEnabled && plans.length > 0 && (
        <section className="rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E] sm:p-8">
          <div className="flex items-center gap-2.5">
            <Calculator className="h-5 w-5 text-[#12558B] dark:text-[#F3B639]" />
            <h2 className="text-xl font-bold text-[#0E2D5E] dark:text-white">Interactive Subscription Estimator</h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                  Number of Rooms: <span className="font-bold">{roomCount}</span>
                </label>
                <input
                  type="range"
                  min={5}
                  max={250}
                  value={roomCount}
                  onChange={(e) => setRoomCount(Number(e.target.value))}
                  className="w-full accent-[#12558B]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Select Base Plan</label>
                <select
                  value={selectedPlanSlug}
                  onChange={(e) => setSelectedPlanSlug(e.target.value)}
                  className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                >
                  {plans.map((p) => (
                    <option key={p.id} value={p.slug}>{p.name}</option>
                  ))}
                </select>
              </div>

              {addons.length > 0 && (
                <div>
                  <span className="mb-2 block text-sm font-medium text-[#0E2D5E] dark:text-white">Include Add-Ons</span>
                  <div className="flex flex-wrap gap-2">
                    {addons.map((a) => {
                      const active = selectedAddons.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() =>
                            setSelectedAddons((prev) =>
                              active ? prev.filter((x) => x !== a.id) : [...prev, a.id]
                            )
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                            active
                              ? "border-[#12558B] bg-[#12558B]/10 text-[#0E2D5E] dark:border-[#F3B639] dark:text-white"
                              : "border-[#E0E3E7] text-[#45495E] dark:border-white/20 dark:text-[#E0E3E7]"
                          }`}
                        >
                          {a.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-xl bg-[#F7F8FC] p-6 dark:bg-[#081A38] lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#45495E] dark:text-[#E0E3E7]">
                  Estimated {billing === "annual" ? "Annual (Per Month)" : "Monthly"} Total
                </p>
                <div className="mt-2 text-3xl font-bold text-[#0E2D5E] dark:text-white">
                  {estimatedTotal !== null ? `$${estimatedTotal.toLocaleString()}/mo` : "Custom Quote Required"}
                </div>
                <p className="mt-2 text-xs text-[#45495E] dark:text-[#E0E3E7]">
                  Calculated strictly from configured plan and add-on rates for {roomCount} rooms.
                </p>
              </div>
              <Link
                href="/book-demo"
                className="mt-6 block rounded-lg bg-[#F3B639] py-3 text-center text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
              >
                Confirm Quote with Demo
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Responsive Comparison Matrix */}
      {comparison.length > 0 && (
        <section>
          <h2 className="mb-6 text-2xl font-bold text-[#0E2D5E] dark:text-white">Plan Comparison Table</h2>
          <div className="w-full overflow-x-auto rounded-2xl border border-[#E0E3E7] bg-white dark:border-white/15 dark:bg-[#0E2D5E]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E0E3E7] bg-[#F7F8FC] dark:border-white/15 dark:bg-[#081A38]">
                  <th className="p-4 font-bold text-[#0E2D5E] dark:text-white">Capability</th>
                  {plans.map((p) => (
                    <th key={p.id} className="p-4 font-bold text-[#0E2D5E] dark:text-white">{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((cat) => (
                  <React.Fragment key={cat.id}>
                    <tr className="bg-[#4A2A8A]/5 dark:bg-white/5">
                      <td colSpan={plans.length + 1} className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
                        {cat.name}
                      </td>
                    </tr>
                    {cat.rows.map((row) => (
                      <tr key={row.id} className="border-t border-[#E0E3E7] dark:border-white/10">
                        <td className="p-4 font-medium text-[#0E2D5E] dark:text-white">{row.featureName}</td>
                        {plans.map((p) => {
                          const val = row.planValues?.[p.slug];
                          return (
                            <td key={p.id} className="p-4 text-[#45495E] dark:text-[#E0E3E7]">
                              {val === true ? (
                                <Check className="h-4 w-4 text-[#12558B] dark:text-[#F3B639]" />
                              ) : val === false || val === undefined ? (
                                <Minus className="h-4 w-4 opacity-40" />
                              ) : (
                                <span className="text-xs font-semibold">{String(val)}</span>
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
        </section>
      )}
    </div>
  );
}
