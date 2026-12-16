import React from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";

const ROWS = [
  { capability: "Visual Front Desk & Room Grid", roomlifter: true, legacy: "Basic Table", manual: false },
  { capability: "Live Mobile Housekeeping Sync", roomlifter: true, legacy: "Add-on / Delayed", manual: false },
  { capability: "Native FoodPOS with Direct Folio Posting", roomlifter: true, legacy: "Separate Terminal", manual: false },
  { capability: "Multi-Kitchen KOT Station Routing", roomlifter: true, legacy: false, manual: false },
  { capability: "In-Room Dining Synced to POS", roomlifter: true, legacy: false, manual: false },
  { capability: "Ingredient-Level Recipe & Inventory", roomlifter: true, legacy: "External Tool", manual: false },
  { capability: "Automated Night Audit & Daily Ledger", roomlifter: true, legacy: true, manual: false },
  { capability: "Commission-Free Direct Booking Engine", roomlifter: true, legacy: "Third-Party Widget", manual: false },
  { capability: "Multi-Property Central Reservation System", roomlifter: true, legacy: "Separate Logins", manual: false },
];

export default function ComparePage() {
  return (
    <main className="bg-[#F7F8FC] py-16 dark:bg-[#081A38]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-5xl">
            Compare RoomLifter Against Fragmented Property Tools
          </h1>
          <p className="mt-4 text-base text-[#45495E] dark:text-[#E0E3E7]">
            See how an integrated hotel management platform compares with disconnected legacy software and manual spreadsheets.
          </p>
        </div>

        <div className="mt-10 w-full overflow-x-auto rounded-2xl border border-[#E0E3E7] bg-white dark:border-white/15 dark:bg-[#0E2D5E]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E0E3E7] bg-[#0E2D5E] text-white">
                <th className="p-4 font-bold">Operational Capability</th>
                <th className="p-4 font-bold text-[#F3B639]">RoomLifter Platform</th>
                <th className="p-4 font-bold">Disconnected Legacy PMS</th>
                <th className="p-4 font-bold">Manual Spreadsheets</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.capability} className="border-t border-[#E0E3E7] dark:border-white/10">
                  <td className="p-4 font-medium text-[#0E2D5E] dark:text-white">{r.capability}</td>
                  <td className="p-4">
                    <Check className="h-5 w-5 text-[#12558B] dark:text-[#F3B639]" />
                  </td>
                  <td className="p-4 text-xs text-[#45495E] dark:text-[#E0E3E7]">
                    {r.legacy === true ? <Check className="h-4 w-4" /> : r.legacy === false ? <Minus className="h-4 w-4 opacity-40" /> : r.legacy}
                  </td>
                  <td className="p-4">
                    <Minus className="h-4 w-4 opacity-40" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/book-demo"
            className="inline-block rounded-lg bg-[#F3B639] px-7 py-3.5 text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
          >
            Schedule a Side-by-Side Walkthrough
          </Link>
        </div>
      </div>
    </main>
  );
}
