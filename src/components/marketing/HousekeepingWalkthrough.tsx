"use client";

import React, { useState } from "react";
import { ClipboardList, QrCode, Shirt, Wrench, CheckCircle2, Layers } from "lucide-react";

const TABS = [
  {
    id: "housekeeping-board",
    label: "Housekeeping Board",
    icon: ClipboardList,
    title: "Live Central Housekeeping Status Board",
    subtitle: "Floor supervisors track dirty, in-progress, and inspected rooms with one-click staff assignments.",
    badge: "Auto Reception Sync",
    image: "/brand/hk-board.jpg",
    imageAlt: "RoomLifter Live Central Housekeeping Status Board",
    highlights: [
      {
        title: "Checkout Auto-Trigger",
        desc: "The moment reception clicks 'Check-Out' on Room 304, the room instantly flips to 'Dirty' on the board.",
      },
      {
        title: "Staff Allocation",
        desc: "Assign 10 rooms to Ramesh and 12 rooms to Suresh. Staff see only their assigned rooms on mobile.",
      },
      {
        title: "Inspection Guarantee",
        desc: "Two-stage workflow: Floor boy marks 'Cleaned', then supervisor marks 'Inspected' before check-in opens.",
      },
    ],
  },
  {
    id: "door-qr",
    label: "RoomClean Door QR",
    icon: QrCode,
    title: "RoomClean Door QR & Staff Mobile Check-In",
    subtitle: "Floor staff scan or log in to update room readiness in real time without calling reception.",
    badge: "Instant Mobile Sync",
    image: "/brand/hk-door-qr.jpg",
    imageAlt: "RoomLifter RoomClean Door QR Staff Access",
    highlights: [
      {
        title: "Zero Paper Checklists",
        desc: "Staff log in directly from their phone to view assigned rooms and update cleaning status.",
      },
      {
        title: "Live Reception Visibility",
        desc: "Front desk sees room readiness the exact second a floor attendant marks it clean.",
      },
      {
        title: "Role-Based Access",
        desc: "Secure staff login ensures only authorized attendants and supervisors can update room states.",
      },
    ],
  },
  {
    id: "dhobi-linen",
    label: "Dhobi & Linen Tracker",
    icon: Shirt,
    title: "Dhobi & Linen Inventory Tracker",
    subtitle: "Track soiled linen dispatch, laundry returns, and room-wise fresh stock across every floor.",
    badge: "Linen Audit Ready",
    image: "/brand/hk-door-qr.jpg",
    imageAlt: "RoomLifter Dhobi and Linen Tracker",
    highlights: [
      {
        title: "Dispatch & Return Logs",
        desc: "Record bedsheets, towels, and pillowcases sent to laundry and verify counts on return.",
      },
      {
        title: "Floor-Wise Par Levels",
        desc: "Ensure every floor pantry has enough fresh linen before peak check-in hours.",
      },
      {
        title: "Loss & Damage Control",
        desc: "Spot missing or damaged items early with clear daily linen movement records.",
      },
    ],
  },
  {
    id: "ooo-lock",
    label: "Out-of-Order Lock",
    icon: Wrench,
    title: "Out-of-Order (OOO) Room Lock",
    subtitle: "Block maintenance rooms locally and automatically sync unavailable inventory across OTAs.",
    badge: "Zero Overbooking",
    image: "/brand/hk-ooo-lock.jpg",
    imageAlt: "RoomLifter Out-of-Order Room Lock View",
    highlights: [
      {
        title: "Instant Room Blocking",
        desc: "Mark Room 106 as Out-of-Order for plumbing or AC repair so it cannot be sold by mistake.",
      },
      {
        title: "Live Rack Visibility",
        desc: "OOO rooms are clearly badged on the room rack alongside Vacant, Occupied, and Confirmed rooms.",
      },
      {
        title: "One-Click Release",
        desc: "Once maintenance signs off, release the room back to sellable inventory immediately.",
      },
    ],
  },
];

export function HousekeepingWalkthrough() {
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
            <span className="text-[#12558B] dark:text-[#F3B639]">Floor Readiness Workflow</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
            Click through the tabs to see how floor boys, housekeeping supervisors, and receptionists
            collaborate seamlessly.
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
