"use client";

import React, { useState } from "react";
import { Building2, Network, BarChart3, ShieldCheck, CheckCircle2, Layers } from "lucide-react";

const TABS = [
  {
    id: "command-center",
    label: "Chain Command Center",
    icon: Building2,
    title: "Centralized Chain Command Center",
    subtitle: "Access every property, branch dashboard, and staff portal from one unified single-login interface.",
    badge: "Single-Login Control",
    image: "/brand/mp-command-center.jpg",
    imageAlt: "RoomLifter Centralized Chain Command Center Login",
    highlights: [
      {
        title: "One Login, All Branches",
        desc: "Switch seamlessly between hotels, resorts, and boutique properties without juggling separate accounts.",
      },
      {
        title: "Branch-Level Oversight",
        desc: "Monitor live occupancy, check-ins, and property alerts across your entire hospitality portfolio.",
      },
      {
        title: "Centralized Configuration",
        desc: "Standardize rate plans, guest workflows, and operational policies from head office.",
      },
    ],
  },
  {
    id: "cross-property-crs",
    label: "Cross-Property CRS",
    icon: Network,
    title: "Cross-Property Central Reservation System (CRS)",
    subtitle: "View real-time room inventory, availability, and occupancy across multiple properties on one screen.",
    badge: "Live Inventory Sync",
    image: "/brand/mp-cross-crs.jpg",
    imageAlt: "RoomLifter Cross-Property CRS Room View",
    highlights: [
      {
        title: "Instant Availability Check",
        desc: "Check vacant, occupied, arrival, and departure room counts across categories at a glance.",
      },
      {
        title: "Unified Rate & Block Control",
        desc: "Manage pricing, walk-ins, holds, and Out-of-Order blocks without double-booking risks.",
      },
      {
        title: "Cross-Branch Bookings",
        desc: "Redirect overflow guests to sister properties with instant live room availability visibility.",
      },
    ],
  },
  {
    id: "group-pnl",
    label: "Group P&L Benchmarks",
    icon: BarChart3,
    title: "Group P&L & Revenue Benchmarks",
    subtitle: "Compare occupancy, ADR, RevPAR, channel mix, and payment collections across every property in your group.",
    badge: "Executive Analytics",
    image: "/brand/housekeeping-dashboard.jpg",
    imageAlt: "RoomLifter Group P&L Benchmarks Dashboard",
    highlights: [
      {
        title: "Live KPI Comparison",
        desc: "Track occupancy %, ADR, RevPAR, and total revenue across properties in real time.",
      },
      {
        title: "Channel Revenue Mix",
        desc: "Compare direct PMS bookings against MakeMyTrip and Booking.com revenue contributions.",
      },
      {
        title: "Consolidated Payment Split",
        desc: "Review cash, card, UPI, and complimentary collections for accurate head-office reconciliation.",
      },
    ],
  },
  {
    id: "staff-governance",
    label: "Staff Role Governance",
    icon: ShieldCheck,
    title: "Granular Staff Role & Permission Governance",
    subtitle: "Control exactly what admins, managers, captains, housekeepers, and KDS staff can view or edit.",
    badge: "Security Group RBAC",
    image: "/brand/mp-staff-governance.webp",
    imageAlt: "RoomLifter Staff Role Governance and Security Group Permissions",
    highlights: [
      {
        title: "Role-Based Access Control",
        desc: "Assign tailored permissions for Admin, Captain, Hotel Manager, Housekeepers, KDS, and Manager roles.",
      },
      {
        title: "Toggle-Level Controls",
        desc: "Enable or disable sensitive actions like bill cancellation, KOT reprints, and order splits with one toggle.",
      },
      {
        title: "Chain-Wide Audit Safety",
        desc: "Protect inventory, revenue, and operational settings across every outlet and property branch.",
      },
    ],
  },
];

export function MultiPropertyWalkthrough() {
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
            Experience{" "}
            <span className="text-[#12558B] dark:text-[#F3B639]">Multi-Property Control</span>{" "}
            Firsthand
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
            Click the tabs below to explore how RoomLifter unifies operations, reservations,
            analytics, and staff permissions across all your properties.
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
