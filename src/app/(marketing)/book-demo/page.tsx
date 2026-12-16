"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  Sparkles,
  UtensilsCrossed,
  BarChart3,
  Building2,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const PROPERTY_TYPES = [
  "Small Hotel",
  "Boutique Hotel",
  "Resort",
  "Hotel Chain",
  "Guesthouse / B&B",
  "Motel / Lodge",
  "Vacation Rental",
  "Hostel",
  "Villa / Farmhouse",
  "Other",
];

const SOFTWARE_SOLUTIONS = [
  "Front Desk & Grid",
  "Housekeeping App",
  "Night Audit & Reports",
  "Multi-Property CRS",
  "Native FoodPOS",
  "Multi-Kitchen KOT",
  "In-Room Dining",
  "Recipe & Inventory",
  "Direct Booking Engine",
];

const DEMO_HIGHLIGHTS = [
  {
    title: "Front Desk & Room Management",
    desc: "Walk through visual grid allocation, rapid check-ins, folio splitting, and night audit workflows.",
    icon: LayoutGrid,
  },
  {
    title: "Housekeeping Operations",
    desc: "See live room status updates, attendant task assignment, and turnaround tracking.",
    icon: Sparkles,
  },
  {
    title: "Restaurant POS & Room Service",
    desc: "Inspect Native FoodPOS billing, Multi-Kitchen KOT routing, and In-Room Dining orders.",
    icon: UtensilsCrossed,
  },
  {
    title: "Owner Dashboard & Reports",
    desc: "Review occupancy metrics, daily revenue summaries, and audit-ready financial reports.",
    icon: BarChart3,
  },
  {
    title: "Multi-Property Management",
    desc: "Explore centralized group oversight and rate control across multiple properties.",
    icon: Building2,
  },
];

export default function BookDemoPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    hotelName: "",
    propertyType: "",
    roomCount: "",
    location: "",
    modules: [] as string[],
    preferredTime: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleModule = (mod: string) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.includes(mod)
        ? prev.modules.filter((m) => m !== mod)
        : [...prev.modules, mod],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (form.modules.length === 0) {
      setError("Please select at least one RoomLifter software module.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/public/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "DEMO", ...form }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Submission failed. Please verify your inputs.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-[#F7F8FC] py-12 dark:bg-[#081A38] lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-[#45495E] dark:text-[#E0E3E7]">
          <Link href="/" className="hover:text-[#12558B] dark:hover:text-[#F3B639]">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-[#0E2D5E] dark:text-white">Book Demo</span>
        </nav>

        <div className="mb-10 max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl lg:text-5xl">
            Book Your Personalised{" "}
            <span className="text-[#12558B] dark:text-[#F3B639]">RoomLifter</span> Demo.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-lg">
            Schedule a live walkthrough tailored to your property size, daily operations, and dining workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E0E3E7] bg-white p-6 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E] sm:p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#12558B] dark:text-[#F3B639]" />
                  <h2 className="mt-4 text-2xl font-bold text-[#0E2D5E] dark:text-white">
                    Demo Request Received
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#45495E] dark:text-[#E0E3E7]">
                    Thank you, {form.fullName}. Our product specialists have logged your request for{" "}
                    <span className="font-semibold">{form.hotelName}</span> and will reach out to coordinate your session.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 p-3.5 text-sm text-red-800 dark:border-red-500/40 dark:bg-red-950/50 dark:text-red-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                        WhatsApp / Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                        Hotel / Property Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        value={form.hotelName}
                        onChange={(e) => setForm({ ...form, hotelName: e.target.value })}
                        className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                        Property Type <span className="text-red-600">*</span>
                      </label>
                      <select
                        required
                        value={form.propertyType}
                        onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                        className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                      >
                        <option value="">Select type</option>
                        {PROPERTY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                        Total Rooms <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        type="number"
                        min={1}
                        value={form.roomCount}
                        onChange={(e) => setForm({ ...form, roomCount: e.target.value })}
                        className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                        City / Location <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                      Interested Software Solution <span className="text-red-600">*</span>
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {SOFTWARE_SOLUTIONS.map((mod) => {
                        const active = form.modules.includes(mod);
                        return (
                          <button
                            type="button"
                            key={mod}
                            onClick={() => toggleModule(mod)}
                            className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                              active
                                ? "border-[#12558B] bg-[#12558B]/10 text-[#0E2D5E] dark:border-[#F3B639] dark:bg-[#F3B639]/15 dark:text-white"
                                : "border-[#E0E3E7] text-[#45495E] hover:bg-[#F7F8FC] dark:border-white/15 dark:text-[#E0E3E7] dark:hover:bg-white/5"
                            }`}
                          >
                            {mod}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                      Preferred Time to Talk / Call
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Weekdays 11:00 AM - 4:00 PM"
                      value={form.preferredTime}
                      onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                      className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">
                      Specific Requirements / Questions
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2.5 text-sm text-[#0E2D5E] focus:border-[#12558B] focus:outline-none dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-lg bg-[#F3B639] py-3.5 text-sm font-bold text-[#0E2D5E] shadow-sm transition hover:bg-[#F7D481] disabled:opacity-60"
                  >
                    {submitting ? "Submitting Request..." : "Schedule Personalised Demo"}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <h2 className="text-xl font-bold text-[#0E2D5E] dark:text-white">
              What You&apos;ll Experience in the Demo
            </h2>

            <div className="space-y-3.5">
              {DEMO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-[#E0E3E7] bg-white p-4 dark:border-white/15 dark:bg-[#0E2D5E]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4A2A8A]/10 text-[#4A2A8A] dark:bg-white/10 dark:text-[#F3B639]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0E2D5E] dark:text-white">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#12558B]/25 bg-[#12558B]/5 p-5 dark:border-[#F3B639]/30 dark:bg-[#133770]">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#0E2D5E] dark:text-white">
                <ShieldCheck className="h-5 w-5 text-[#12558B] dark:text-[#F3B639]" />
                <span>Complimentary Consultation Session</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
                Your product walkthrough is completely free with zero obligation. Our team configures the live session around your property structure and operational goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
