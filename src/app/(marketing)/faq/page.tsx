import React from "react";
import Link from "next/link";

const FAQ_SECTIONS = [
  {
    category: "Platform & Modules",
    items: [
      {
        q: "What modules are included in the RoomLifter platform?",
        a: "RoomLifter provides Front Desk & Grid, Housekeeping App, Night Audit & Reports, Multi-Property CRS, Native FoodPOS, Multi-Kitchen KOT, In-Room QR Dining, Recipe & Inventory, and Direct Booking Engine.",
      },
      {
        q: "Can we run restaurant and room operations together on one database?",
        a: "Yes. Native FoodPOS, Multi-Kitchen KOT, and In-Room QR Dining connect directly to your hotel guest folios and daily Night Audit.",
      },
    ],
  },
  {
    category: "Onboarding & Demo",
    items: [
      {
        q: "How does the personalised demo work?",
        a: "Submit your property details on the Book Demo page. Our specialists configure a walkthrough focused on your property type, room count, and selected modules.",
      },
      {
        q: "Does RoomLifter support multi-property hotel groups?",
        a: "Yes. Multi-Property CRS provides centralized inventory oversight, rate governance, and group reporting across properties.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <main className="bg-[#F7F8FC] py-16 dark:bg-[#081A38]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-base text-[#45495E] dark:text-[#E0E3E7]">
          Answers to common questions about RoomLifter capabilities, deployment, and pricing structure.
        </p>

        <div className="mt-10 space-y-10">
          {FAQ_SECTIONS.map((sec) => (
            <div key={sec.category}>
              <h2 className="text-lg font-bold text-[#4A2A8A] dark:text-[#F7D481]">{sec.category}</h2>
              <div className="mt-4 space-y-3">
                {sec.items.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-xl border border-[#E0E3E7] bg-white p-5 dark:border-white/15 dark:bg-[#0E2D5E]"
                  >
                    <summary className="cursor-pointer list-none font-bold text-[#0E2D5E] dark:text-white">
                      {item.q}
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#0E2D5E] p-8 text-white">
          <h2 className="text-xl font-bold">Have Property-Specific Questions?</h2>
          <p className="mt-2 text-sm text-[#E0E3E7]">
            Book a live demo session or send an inquiry via our Contact page.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/book-demo" className="rounded-lg bg-[#F3B639] px-5 py-2.5 text-sm font-bold text-[#0E2D5E]">
              Book Demo
            </Link>
            <Link href="/contact" className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
