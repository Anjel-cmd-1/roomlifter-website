import React from "react";
import { PricingPageClient } from "@/components/pricing/PricingPageClient";

export const metadata = {
  title: "Pricing | RoomLifter",
  description:
    "Transparent INR pricing for RoomLifter hotel management software. Direct Booking Engine and Restaurant POS included FREE forever.",
};

export default function PricingPage() {
  return (
    <main className="bg-[#F7F8FC] py-16 text-[#0E2D5E] dark:bg-[#081A38] dark:text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PricingPageClient />

        {/* Pricing FAQ */}
        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-2xl font-bold text-[#0E2D5E] dark:text-white sm:text-3xl">
            Pricing &amp; Subscription FAQs
          </h2>
          <div className="mt-6 space-y-4">
            {[
              {
                q: "Are the Direct Booking Engine and Restaurant POS really FREE forever?",
                a: "Yes. Both web modules are included at zero additional module cost across all five room categories, with 0% commission on direct bookings.",
              },
              {
                q: "How is pricing calculated for properties with more than 100 rooms?",
                a: "Properties with 101+ rooms start at ₹6,999/month standard rate plus ₹20 per additional room above 100. Your selected subscription discount (50%, 60%, or 70%) is then applied to that total.",
              },
              {
                q: "Is 18% GST included in the displayed monthly rate?",
                a: "No. Displayed monthly rates and upfront subscription subtotals are exclusive of GST. 18% GST is calculated and shown separately before the final payable total.",
              },
              {
                q: "How do we receive an official quotation for management approval?",
                a: "Use the Get Official Quotation or Book a Demo button to share your room count and preferred billing duration. Our team will prepare an itemized GST-compliant proposal.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-[#E0E3E7] bg-white p-5 dark:border-white/15 dark:bg-[#0E2D5E]"
              >
                <h3 className="text-sm font-bold text-[#0E2D5E] dark:text-white">{faq.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-sm">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
