"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Sun,
  Moon,
  Menu,
  X,
  CalendarCheck,
  Sparkles,
  FileSpreadsheet,
  Building2,
  UtensilsCrossed,
  ChefHat,
  QrCode,
  PackageSearch,
  Globe,
  Hotel,
  Palmtree,
  Gem,
  Network,
  Home,
  BedDouble,
  KeyRound,
  Users,
  Trees,
} from "lucide-react";

const FEATURE_COLUMNS = [
  {
    heading: "HOTEL OPERATIONS",
    items: [
      { label: "Front Desk & Grid", href: "/features/front-desk-grid", desc: "Visual room tape chart, check-ins & folio control", icon: CalendarCheck },
      { label: "Housekeeping", href: "/features/housekeeping", desc: "Real-time room status & attendant task routing", icon: Sparkles },
      { label: "Night Audit & Reports", href: "/features/night-audit-reports", desc: "Automated daily closure, ledger & tax summaries", icon: FileSpreadsheet },
      { label: "Multi-Property", href: "/features/multi-property", desc: "Centralized inventory & rate oversight across branches", icon: Building2 },
    ],
  },
  {
    heading: "FOOD & DINING",
    items: [
      { label: "FoodPOS", href: "/features/foodpos", desc: "Outlet billing with instant room-folio posting", icon: UtensilsCrossed },
      { label: "Multi-Kitchen KOT", href: "/features/multi-kitchen-kot", desc: "Station-routed kitchen order tickets & prep queues", icon: ChefHat },
      { label: "In-Room Dining", href: "/features/in-room-dining", desc: "Contactless room-service ordering by table or room", icon: QrCode },
      { label: "Recipe & Inventory", href: "/features/recipe-inventory", desc: "Ingredient costing, stock deductions & par alerts", icon: PackageSearch },
    ],
  },
  {
    heading: "GROWTH & REVENUE",
    items: [
      { label: "Direct Booking Engine", href: "/features/direct-booking-engine", desc: "Commission-free website reservations & promo codes", icon: Globe },
    ],
  },
];

const INDUSTRY_COLUMNS = [
  [
    { label: "Small Hotels", href: "/industries/small-hotels", icon: Hotel },
    { label: "Resorts", href: "/industries/resorts", icon: Palmtree },
    { label: "Boutique Hotels", href: "/industries/boutique-hotels", icon: Gem },
    { label: "Hotel Chains", href: "/industries/hotel-chains", icon: Network },
    { label: "Guesthouses & B&B", href: "/industries/guesthouses-bnb", icon: Home },
  ],
  [
    { label: "Motels & Lodges", href: "/industries/motels-lodges", icon: BedDouble },
    { label: "Vacation Rentals", href: "/industries/vacation-rentals", icon: KeyRound },
    { label: "Hostels & Dorms", href: "/industries/hostels-dorms", icon: Users },
    { label: "Villas & Farmhouses", href: "/industries/villas-farmhouses", icon: Trees },
  ],
];

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<"features" | "industries" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("rl-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("rl-theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-[#E0E3E7] bg-white/95 backdrop-blur dark:border-white/15 dark:bg-[#081A38]/95"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={() => setOpenMenu(null)} className="flex items-center gap-2 focus:outline-none">
          <img
            src={dark ? "/brand/logo-dark.png" : "/brand/logo-light.jpg"}
            alt="RoomLifter Hotel Management Platform"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            aria-expanded={openMenu === "features"}
            onClick={() => setOpenMenu(openMenu === "features" ? null : "features")}
            className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:text-white dark:hover:bg-white/10"
          >
            Features
            <ChevronDown className={`h-4 w-4 transition-transform ${openMenu === "features" ? "rotate-180" : ""}`} />
          </button>

          <button
            type="button"
            aria-expanded={openMenu === "industries"}
            onClick={() => setOpenMenu(openMenu === "industries" ? null : "industries")}
            className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:text-white dark:hover:bg-white/10"
          >
            Industries
            <ChevronDown className={`h-4 w-4 transition-transform ${openMenu === "industries" ? "rotate-180" : ""}`} />
          </button>

          {[
            { label: "Pricing", href: "/pricing" },
            { label: "Compare", href: "/compare" },
            { label: "Blog", href: "/blog" },
            { label: "FAQ", href: "/faq" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenMenu(null)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:text-white dark:hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E0E3E7] text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:border-white/20 dark:text-white dark:hover:bg-white/10"
          >
            {dark ? <Sun className="h-4 w-4 text-[#F3B639]" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/book-demo"
            onClick={() => setOpenMenu(null)}
            className="rounded-lg bg-[#F3B639] px-5 py-2.5 text-sm font-semibold text-[#0E2D5E] shadow-sm transition hover:bg-[#F7D481]"
          >
            Book Demo
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E0E3E7] dark:border-white/20"
          >
            {dark ? <Sun className="h-4 w-4 text-[#F3B639]" /> : <Moon className="h-4 w-4 text-[#0E2D5E]" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E0E3E7] text-[#0E2D5E] dark:border-white/20 dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`absolute left-0 right-0 top-full z-50 hidden border-t border-[#E0E3E7] bg-white shadow-xl transition-all duration-200 ease-out dark:border-white/15 dark:bg-[#0E2D5E] lg:block ${
          openMenu === "features"
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-8 px-8 py-8">
            {FEATURE_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="mb-4 text-xs font-bold tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
                  {col.heading}
                </p>
                <div className="space-y-2">
                  {col.items.map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <Link
                        key={feat.href}
                        href={feat.href}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-[#F7F8FC] dark:hover:bg-white/10"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#12558B]/10 text-[#12558B] dark:bg-white/10 dark:text-[#F3B639]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#0E2D5E] group-hover:text-[#12558B] dark:text-white dark:group-hover:text-[#F7D481]">
                            {feat.label}
                          </div>
                          <p className="text-xs text-[#45495E] dark:text-[#E0E3E7]/80">{feat.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

      <div
        className={`absolute left-0 right-0 top-full z-50 hidden border-t border-[#E0E3E7] bg-white shadow-xl transition-all duration-200 ease-out dark:border-white/15 dark:bg-[#0E2D5E] lg:block ${
          openMenu === "industries"
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
          <div className="mx-auto max-w-4xl px-8 py-8">
            <p className="mb-4 text-xs font-bold tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
              PROPERTY TYPES SERVED
            </p>
            <div className="grid grid-cols-2 gap-6">
              {INDUSTRY_COLUMNS.map((column, idx) => (
                <div key={idx} className="space-y-2">
                  {column.map((ind) => {
                    const Icon = ind.icon;
                    return (
                      <Link
                        key={ind.href}
                        href={ind.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center gap-3 rounded-xl p-2.5 text-sm font-semibold text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:text-white dark:hover:bg-white/10"
                      >
                        <Icon className="h-4 w-4 text-[#12558B] dark:text-[#F3B639]" />
                        {ind.label}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#E0E3E7] bg-white px-4 py-6 dark:border-white/15 dark:bg-[#0E2D5E] lg:hidden">
          <div className="space-y-6">
            {FEATURE_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="mb-2 text-xs font-bold tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">{col.heading}</p>
                <div className="space-y-1">
                  {col.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg py-2 text-sm font-medium text-[#0E2D5E] dark:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <p className="mb-2 text-xs font-bold tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">INDUSTRIES</p>
              <div className="grid grid-cols-2 gap-1">
                {INDUSTRY_COLUMNS.flat().map((ind) => (
                  <Link
                    key={ind.href}
                    href={ind.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg py-2 text-sm font-medium text-[#0E2D5E] dark:text-white"
                  >
                    {ind.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2 border-t border-[#E0E3E7] pt-4 dark:border-white/15">
              <Link href="/pricing" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-semibold text-[#0E2D5E] dark:text-white">Pricing</Link>
              <Link href="/compare" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-semibold text-[#0E2D5E] dark:text-white">Compare</Link>
              <Link href="/blog" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-semibold text-[#0E2D5E] dark:text-white">Blog</Link>
              <Link href="/faq" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-semibold text-[#0E2D5E] dark:text-white">FAQ</Link>
              <Link
                href="/book-demo"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg bg-[#F3B639] py-3 text-center text-sm font-semibold text-[#0E2D5E]"
              >
                Book Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
