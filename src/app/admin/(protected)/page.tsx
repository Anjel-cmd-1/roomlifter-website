import React from "react";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [totalInquiries, newInquiries, reviewedInquiries, publishedPlans, totalPlans, hero] =
    await Promise.all([
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: "NEW" } }),
      prisma.inquiry.count({ where: { status: { not: "NEW" } } }),
      prisma.pricingPlan.count({ where: { isPublished: true } }),
      prisma.pricingPlan.count(),
      prisma.heroConfig.findUnique({ where: { id: "primary-hero" } }),
    ]);

  const metrics = [
    { label: "Total Inquiries", value: totalInquiries },
    { label: "New Inquiries", value: newInquiries },
    { label: "Reviewed Inquiries", value: reviewedInquiries },
    { label: "Published Pricing Plans", value: publishedPlans },
    { label: "Total Configured Plans", value: totalPlans },
    {
      label: "Last Hero Update",
      value: hero?.updatedAt ? new Date(hero.updatedAt).toLocaleDateString() : "Not updated",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">Administrative Overview</h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E]"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#45495E] dark:text-[#E0E3E7]">
              {m.label}
            </p>
            <p className="mt-2 text-2xl font-bold text-[#0E2D5E] dark:text-white">{m.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
