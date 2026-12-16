import React from "react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white py-16 dark:bg-[#081A38]">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-5xl">
          About RoomLifter
        </h1>
        <p className="text-base leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-lg">
          RoomLifter is a dedicated Hotel Management Software Platform engineered to unify front-office reservations, housekeeping coordination, food and beverage outlets, and direct guest bookings into one dependable operational system.
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
            <h2 className="text-lg font-bold text-[#0E2D5E] dark:text-white">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
              Eliminate fragmented hotel software by giving hospitality teams a clean, fast, single-source-of-truth platform across every shift.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
            <h2 className="text-lg font-bold text-[#0E2D5E] dark:text-white">Platform Principles</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
              Operational clarity, real-time folio and kitchen synchronization, and transparent modular growth for properties of every scale.
            </p>
          </div>
        </div>
        <Link
          href="/book-demo"
          className="inline-block rounded-lg bg-[#F3B639] px-6 py-3 text-sm font-bold text-[#0E2D5E]"
        >
          Book a Platform Walkthrough
        </Link>
      </div>
    </main>
  );
}
