export type RoomTierId = "1-10" | "11-25" | "26-50" | "51-100" | "101+";
export type BillingCycleId = "3m" | "6m" | "12m";

export interface RoomTier {
  id: RoomTierId;
  label: string;
  category: string;
  baseMonthlyPrice: number;
}

export interface BillingCycle {
  id: BillingCycleId;
  label: string;
  months: number;
  discountRate: number;
  discountLabel: string;
  badge?: string;
}

export const ROOM_TIERS: RoomTier[] = [
  { id: "1-10", label: "1–10 Rooms", category: "STARTER PROPERTY", baseMonthlyPrice: 3999 },
  { id: "11-25", label: "11–25 Rooms", category: "GROWTH PROPERTY", baseMonthlyPrice: 4999 },
  { id: "26-50", label: "26–50 Rooms", category: "BOUTIQUE PROPERTY", baseMonthlyPrice: 5999 },
  { id: "51-100", label: "51–100 Rooms", category: "RESORT & CHAIN", baseMonthlyPrice: 6999 },
  { id: "101+", label: "101+ Rooms", category: "ENTERPRISE PROPERTY", baseMonthlyPrice: 6999 },
];

export const BILLING_CYCLES: BillingCycle[] = [
  { id: "3m", label: "3 Months", months: 3, discountRate: 0.5, discountLabel: "50% OFF" },
  { id: "6m", label: "6 Months", months: 6, discountRate: 0.6, discountLabel: "60% OFF" },
  {
    id: "12m",
    label: "1 Year",
    months: 12,
    discountRate: 0.7,
    discountLabel: "70% OFF",
    badge: "BEST VALUE",
  },
];

export interface PricingCalculation {
  tier: RoomTier;
  cycle: BillingCycle;
  effectiveRooms: number;
  standardMonthly: number;
  discountedMonthly: number;
  planSubtotal: number;
  gst: number;
  finalPayable: number;
  savings: number;
}

export function calculatePricing(
  tierId: RoomTierId,
  cycleId: BillingCycleId,
  customRooms = 120
): PricingCalculation {
  const tier = ROOM_TIERS.find((t) => t.id === tierId) ?? ROOM_TIERS[0];
  const cycle = BILLING_CYCLES.find((c) => c.id === cycleId) ?? BILLING_CYCLES[2];

  const effectiveRooms = tier.id === "101+" ? Math.max(101, Math.floor(customRooms || 101)) : 0;
  const standardMonthly =
    tier.id === "101+"
      ? tier.baseMonthlyPrice + (effectiveRooms - 100) * 20
      : tier.baseMonthlyPrice;

  const discountedMonthly = Math.round(standardMonthly * (1 - cycle.discountRate));
  const planSubtotal = discountedMonthly * cycle.months;
  const gst = Math.round(planSubtotal * 0.18);
  const finalPayable = planSubtotal + gst;
  const savings = standardMonthly * cycle.months - planSubtotal;

  return {
    tier,
    cycle,
    effectiveRooms,
    standardMonthly,
    discountedMonthly,
    planSubtotal,
    gst,
    finalPayable,
    savings,
  };
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

