"use client";

import React, { useState } from "react";
import { CheckSquare, MessageCircle, LayoutDashboard, FileSpreadsheet, CheckCircle2, Layers } from "lucide-react";

const TABS = [
  {
    id: "rollover",
    label: "3-Step Rollover",
    icon: CheckSquare,
    title: "Automated 3-Step End-of-Day Settlement",
    subtitle: "Verify pending check-ins, settle open folios, and close the business day in three guided steps.",
    badge: "Zero Missed Folios",
    image: "/brand/na-rollover.jpg",
    imageAlt: "RoomLifter Automated 3-Step End-of-Day Settlement",
    highlights: [
      {
        title: "Pending Check-In & No-Show Guard",
        desc: "Automatically flags unclosed arrivals so receptionists mark No-Show or Check-In before date rollover.",
      },
      {
        title: "Folio & FoodPOS Reconciliation",
        desc: "Cross-checks room tariffs, advance payments, and restaurant bills in one unified settlement view.",
      },
      {
        title: "1-Click Business Date Rollover",
        desc: "Locks the audited day's ledger to prevent backdated edits or cashier tampering.",
      },
    ],
  },
  {
    id: "whatsapp-flash",
    label: "6 AM WhatsApp Flash",
    icon: MessageCircle,
    title: "6 AM Automated Owner WhatsApp Flash",
    subtitle: "Receive yesterday's complete revenue, occupancy, ADR, RevPAR, and cash/UPI breakdown on WhatsApp.",
    badge: "Auto-Bot Delivery",
    image: "/brand/na-whatsapp-flash.jpg",
    imageAlt: "RoomLifter 6 AM WhatsApp Daily Flash Report",
    highlights: [
      {
        title: "Room & FoodPOS Split",
        desc: "See exact room tariff revenue alongside restaurant and POS collections at a glance.",
      },
      {
        title: "Cash, UPI & Card Breakdown",
        desc: "Verify counter cash, UPI QR collections, card swipes, and pending corporate folios.",
      },
      {
        title: "Zero Manual Reporting",
        desc: "Delivered automatically at 6:00 AM every morning without waiting for staff spreadsheets.",
      },
    ],
  },
  {
    id: "revpar-dashboard",
    label: "Owner RevPAR Dashboard",
    icon: LayoutDashboard,
    title: "Owner RevPAR & Revenue Analytics Dashboard",
    subtitle: "Track occupancy, ADR, RevPAR, OTA channel mix, and payment methods in real time.",
    badge: "Live Owner View",
    image: "/brand/housekeeping-dashboard.jpg",
    imageAlt: "RoomLifter Owner RevPAR Dashboard",
    highlights: [
      {
        title: "Live Occupancy & RevPAR",
        desc: "Monitor room category occupancy, average daily rate, and revenue per available room.",
      },
      {
        title: "Channel Revenue Mix",
        desc: "Compare direct PMS bookings against MakeMyTrip and Booking.com revenue share.",
      },
      {
        title: "Payment Mode Tracking",
        desc: "Track cash, card, UPI, and complimentary settlements across every shift.",
      },
    ],
  },
  {
    id: "gst-ledger",
    label: "GST Tax Ledger",
    icon: FileSpreadsheet,
    title: "Automated GST Tax Invoicing & GSTR-1 Spreadsheet Ledger",
    subtitle: "Split SAC 996311 (Rooms) and SAC 996331 (Food) taxes accurately for seamless chartered accountant filings.",
    badge: "GST Suvidha Ready",
    image: "/brand/na-gst-ledger.jpg",
    imageAlt: "RoomLifter Automated GST Tax Invoicing and Ledger",
    highlights: [
      {
        title: "B2B Corporate Tax Invoices",
        desc: "Validates company GSTIN format and prints legal tax invoices that your corporate clients can claim ITC on.",
      },
      {
        title: "1-Click GSTR-1 Excel Export",
        desc: "Hand your CA an Excel file formatted exactly for the GST portal on the 1st of every month.",
      },
      {
        title: "Zero Tax Notice Risk",
        desc: "Separates 5%/18% room tariff GST and 5% restaurant GST automatically to avoid tax scrutiny.",
      },
    ],
  },
];

export function NightAuditWalkthrough() {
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
            Explore the{" "}
            <span className="text-[#12558B] dark:text-[#F3B639]">Night Audit Routine</span> Firsthand
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
            See how RoomLifter safeguards your hotel&apos;s daily revenue, eliminates cashier theft,
            and gives owners total peace of mind.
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
