"use client";

import React, { useEffect, useState } from "react";
import { LayoutGrid, Printer, Smartphone, Box, CheckCircle2, Layers } from "lucide-react";

const TABS = [
  {
    id: "dining-table-layout",
    label: "Dining Table Layout",
    icon: LayoutGrid,
    title: "Visual Table Layout & Room Folio Transfer",
    subtitle: "Manage Tables, Gazebo, and Bajoth sections with instant 1-click posting to hotel guest rooms.",
    badge: "PMS Folio Bridge",
    image: "/brand/foodpos-tables.jpg",
    imageAlt: "RoomLifter Dining Table Layout and Gazebo Floor View",
    highlights: [
      {
        title: "Color-Coded Table Status",
        desc: "See vacant, running, KOT generated, and bill printed tables at a glance across all dining zones.",
      },
      {
        title: "1-Click Room Transfer",
        desc: "Select a resident guest room, verify their name automatically, and merge the dinner bill into their PMS folio.",
      },
      {
        title: "Table Shifting & Splitting",
        desc: "Shift orders between indoor and outdoor tables or split bills across cash, UPI, and card in seconds.",
      },
    ],
  },
  {
    id: "multi-kitchen-kot",
    label: "Multi-Kitchen KOT & KDS",
    icon: Printer,
    title: "Multi-Kitchen KOT Routing & Live KDS",
    subtitle: "Route orders automatically to kitchen prep stations with real-time pending, running, and served tracking.",
    badge: "Zero Missed Orders",
    image: "/brand/foodpos-kds.jpg",
    imageAlt: "RoomLifter Kitchen Display System KDS Dashboard",
    highlights: [
      {
        title: "Station-Wise Ticket Routing",
        desc: "Split main course, tandoor, dessert, and bar items to the right kitchen screen or printer automatically.",
      },
      {
        title: "Live Prep Timers",
        desc: "Track exact elapsed time per table and token so chefs prioritize delayed and urgent orders first.",
      },
      {
        title: "One-Tap Accept & Serve",
        desc: "Kitchen staff tap to accept, update special notes, and mark dishes served with instant captain sync.",
      },
    ],
  },
  {
    id: "qr-dining",
    label: "In-Room QR Dining",
    icon: Smartphone,
    title: "Contactless In-Room QR Dining & Settlement",
    subtitle: "Let guests scan, order, and settle via UPI, card, cash, or room folio with zero manual re-entry.",
    badge: "Instant Folio Sync",
    image: "/brand/foodpos-hero.jpg",
    imageAlt: "RoomLifter Payment Settlement and Split Mode",
    highlights: [
      {
        title: "Multi-Mode Settlement",
        desc: "Accept cash, UPI, card, Zomato, loyalty points, or split payments from a single settlement screen.",
      },
      {
        title: "Quick Cash Denominations",
        desc: "Fast cashier buttons for ₹50, ₹100, ₹200, ₹500, ₹1,000, and ₹2,000 speed up peak-hour checkouts.",
      },
      {
        title: "Direct Room-Folio Posting",
        desc: "Resident orders post cleanly to the room folio with itemized tax and receipt records.",
      },
    ],
  },
  {
    id: "recipe-costing",
    label: "Recipe & Stock Costing",
    icon: Box,
    title: "Portion Variations, Recipe & Stock Costing",
    subtitle: "Manage item weights, sizes, pricing tiers, and automated stock deductions from every billed order.",
    badge: "Live Cost Control",
    image: "/brand/foodpos-recipe-costing.jpg",
    imageAlt: "RoomLifter Recipe Variations and Pricing Tiers",
    highlights: [
      {
        title: "Weight & Size Variations",
        desc: "Configure 100g, 250g, 500g or Small, Medium, Large portions with accurate pricing on every menu item.",
      },
      {
        title: "Multi-Tier Pricing",
        desc: "Switch seamlessly between dining, room-service, or outlet pricing tiers without duplicating menu items.",
      },
      {
        title: "Real-Time Stock Sync",
        desc: "Every confirmed order updates consumption, tax, and discount totals automatically for accurate food costing.",
      },
    ],
  },
];

export function FoodPosWalkthrough() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (hash === "kot" || hash === "multi-kitchen-kot") {
        setActiveId("multi-kitchen-kot");
        document.getElementById("foodpos-suite")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (hash === "qr-dining" || hash === "qr" || hash === "in-room-qr-dining" || hash === "in-room-dining") {
        setActiveId("qr-dining");
        document.getElementById("foodpos-suite")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (hash === "inventory" || hash === "recipe" || hash === "recipe-costing" || hash === "recipe-inventory") {
        setActiveId("recipe-costing");
        document.getElementById("foodpos-suite")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (hash === "tables" || hash === "dining-table-layout") {
        setActiveId("dining-table-layout");
        document.getElementById("foodpos-suite")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <section
      id="foodpos-suite"
      className="relative scroll-mt-20 border-b border-[#E0E3E7] bg-[#F7F8FC] py-16 dark:border-white/15 dark:bg-[#081A38] lg:py-20"
    >
      <span id="kot" className="absolute -top-20" aria-hidden="true" />
      <span id="qr-dining" className="absolute -top-20" aria-hidden="true" />
      <span id="inventory" className="absolute -top-20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
            <Layers className="h-3.5 w-3.5" />
            Live Interactive Walkthrough
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
            Explore the{" "}
            <span className="text-[#12558B] dark:text-[#F3B639]">FoodPOS Operations Suite</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
            See how RoomLifter connects your restaurant tables, kitchen line, guest bedrooms, and
            store inventory effortlessly.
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
