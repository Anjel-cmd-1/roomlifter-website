import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PricingExperience, type ComparisonCategoryDTO } from "@/components/pricing/PricingExperience";

export const dynamic = "force-dynamic";

export default async function PricingPage() {
  let plans: any[] = [];
  let addons: any[] = [];
  let comparison: ComparisonCategoryDTO[] = [];
  let calcConfig = null;

  try {
    plans = await prisma.pricingPlan.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
    addons = await prisma.pricingAddon.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: "asc" },
    });
    const rawCats = await prisma.comparisonCategory.findMany({
      orderBy: { displayOrder: "asc" },
      include: { rows: { orderBy: { displayOrder: "asc" } } },
    });
    comparison = rawCats.map((c) => ({
      id: c.id,
      name: c.name,
      rows: c.rows.map((r) => ({
        id: r.id,
        featureName: r.featureName,
        description: r.description,
        planValues: (r.planValues as Record<string, boolean | string>) || {},
      })),
    }));
    calcConfig = await prisma.calculatorConfig.findUnique({ where: { id: "default-calc" } });
  } catch {
    // Graceful fallback before DB initialization
  }

  return (
    <main className="bg-[#F7F8FC] py-16 dark:bg-[#081A38]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section 1 & 2: Hero & Pricing Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-5xl">
            Transparent Pricing. Flexible Hotel Management.
          </h1>
          <p className="mt-4 text-base text-[#45495E] dark:text-[#E0E3E7] sm:text-lg">
            Choose the RoomLifter solution that fits your property&apos;s operational needs. Scale modules cleanly as your rooms and dining outlets grow.
          </p>
        </div>

        <div className="mt-12">
          <PricingExperience
            plans={plans}
            addons={addons}
            comparison={comparison}
            calcConfig={calcConfig}
          />
        </div>

        {/* Section 9: Pricing FAQ */}
        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">Pricing &amp; Subscription FAQs</h2>
          <div className="mt-6 space-y-4">
            {[
              {
                q: "Can we upgrade our plan or add dining modules later?",
                a: "Yes. Properties can upgrade plans or activate optional add-on modules at any time without migrating data.",
              },
              {
                q: "How are multi-property groups billed?",
                a: "Multi-Property CRS deployments are structured around total property count and active operational modules across your group.",
              },
              {
                q: "How do we receive a formal quote for our property?",
                a: "Submit your property room count and required modules through Book Demo, and our team will prepare an exact breakdown.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-[#E0E3E7] bg-white p-5 dark:border-white/15 dark:bg-[#0E2D5E]"
              >
                <h3 className="text-sm font-bold text-[#0E2D5E] dark:text-white">{faq.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 10: Final CTA */}
        <section className="mt-20 rounded-2xl bg-[#0E2D5E] p-8 text-center text-white sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Not Sure Which Plan Is Right for Your Property?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#E0E3E7]">
            Walk through your front desk, housekeeping, and dining requirements with our specialists.
          </p>
          <Link
            href="/book-demo"
            className="mt-6 inline-block rounded-lg bg-[#F3B639] px-7 py-3.5 text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
          >
            Book a Personalised Demo
          </Link>
        </section>
      </div>
    </main>
  );
}
