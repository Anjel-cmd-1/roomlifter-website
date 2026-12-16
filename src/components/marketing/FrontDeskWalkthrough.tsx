"use client";

import React, { useState } from "react";
import { Calendar, UserCheck, LayoutGrid, Receipt, CheckCircle2, Layers } from "lucide-react";

const TABS = [
  {
    id: "tape-chart",
    label: "Visual Tape Chart",
    icon: Calendar,
    title: "Multi-Day Interactive Tape Chart (Room Calendar)",
    subtitle: "Drag reservations between room numbers or categories without losing rate integrity.",
    badge: "Real-Time OTA Lock",
    image: "/brand/walkthrough-tape-chart.jpg",
    imageAlt: "RoomLifter Multi-Day Interactive Tape Chart Room Calendar",
    highlights: [
      {
        title: "Color-Coded Status",
        desc: "Green for checked-in guests, blue for confirmed arrivals, and red/amber for pending or due-out rooms.",
      },
      {
        title: "Drag-and-Drop Upgrades",
        desc: "Move a guest from Deluxe 101 to Suite 201 in seconds with automatic tariff adjustment prompts.",
      },
      {
        title: "Zero Double-Bookings",
        desc: "Blocking a room locally instantly pulls inventory off MakeMyTrip, Agoda, and Booking.com.",
      },
    ],
  },
  {
    id: "check-in",
    label: "30-Second Check-In",
    icon: UserCheck,
    title: "30-Second Walk-In & Reservation Check-In",
    subtitle: "Assign rooms, select rate plans, and confirm guest details from a single unified screen.",
    badge: "Instant Folio Creation",
    image: "/brand/walkthrough-checkin.jpg",
    imageAlt: "RoomLifter 30-Second Check-In and New Reservation Screen",
    highlights: [
      {
        title: "Multi-Room Selection",
        desc: "Assign multiple rooms across categories in one booking with live per-night pricing.",
      },
      {
        title: "Flexible Rate Plans",
        desc: "Switch between EP, CP, or custom plans with automatic tax and discount calculations.",
      },
      {
        title: "One-Click Check-In",
        desc: "Capture guest count, down payments, and check in guests in under 30 seconds.",
      },
    ],
  },
  {
    id: "room-rack",
    label: "Live Room Rack",
    icon: LayoutGrid,
    title: "Live Room View Rack & Floor Status",
    subtitle: "Monitor vacant, occupied, out-of-order, and housekeeping status across every room at a glance.",
    badge: "Live Floor Sync",
    image: "/brand/walkthrough-room-rack.jpg",
    imageAlt: "RoomLifter Live Room View Rack",
    highlights: [
      {
        title: "Instant Status Filters",
        desc: "Filter rooms by Vacant, Occupied, Arrivals, Departure, Hold, or Block in one click.",
      },
      {
        title: "Category Breakdown",
        desc: "See live counts of available, occupied, arrival, and departure rooms by room type.",
      },
      {
        title: "Quick Walk-In & OOO",
        desc: "Spot walk-in guests and Out-of-Order rooms immediately without switching screens.",
      },
    ],
  },
  {
    id: "folio-transfer",
    label: "Restaurant Folio Transfer",
    icon: Receipt,
    title: "Restaurant & Room Folio Transfer",
    subtitle: "Post dining, pickup, and room-service bills directly to the guest's room folio with zero manual entry.",
    badge: "Native FoodPOS Sync",
    image: "/brand/walkthrough-folio-transfer.jpg",
    imageAlt: "RoomLifter Restaurant Folio Transfer and Table Orders",
    highlights: [
      {
        title: "Table & Room Orders",
        desc: "Manage indoor tables, pickup orders, and room-service bills from one unified POS view.",
      },
      {
        title: "Instant Folio Posting",
        desc: "Transfer restaurant charges directly to Room 101 or Room 102 without paper slips.",
      },
      {
        title: "Zero Unposted Bills",
        desc: "Every kitchen and dining order is tracked and settled cleanly before guest checkout.",
      },
    ],
  },
];

export function FrontDeskWalkthrough() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section className="border-b border-[#E0E3E7] bg-[#F7F8FC] py-16 dark:border-white/15 dark:bg-[#081A38] lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
            <Layers className="h-3.5 w-3.5" />
            Live Interactive Walkthrough
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
            Experience the{" "}
            <span className="text-[#12558B] dark:text-[#F3B639]">Reception Workflow</span> Firsthand
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
            Click the tabs below to explore how RoomLifter streamlines every front desk touchpoint from
            walk-in entry to checkout.
          </p>
        </div>

        {/* Interactive Tab Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "bg-[#12558B] text-white shadow-md dark:bg-[#F3B639] dark:text-[#0E2D5E]"
                    : "border border-[#E0E3E7] bg-white text-[#0E2D5E] hover:bg-[#F7F8FC] dark:border-white/15 dark:bg-[#0E2D5E] dark:text-[#E0E3E7] dark:hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E0E3E7] bg-white p-4 shadow-xl dark:border-white/15 dark:bg-[#0E2D5E] sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#0E2D5E] dark:text-white sm:text-xl">
                {activeTab.title}
              </h3>
              <p className="mt-1 text-xs text-[#45495E] dark:text-[#E0E3E7] sm:text-sm">
                {activeTab.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-3 py-1 text-xs font-semibold text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {activeTab.badge}
            </span>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-[#E0E3E7] bg-[#F7F8FC] dark:border-white/15 dark:bg-[#081A38]">
            <img
              src={activeTab.image}
              alt={activeTab.imageAlt}
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {activeTab.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E0E3E7] bg-[#F7F8FC] p-5 dark:border-white/15 dark:bg-[#081A38]"
              >
                <h4 className="text-base font-bold text-[#0E2D5E] dark:text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
