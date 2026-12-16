import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INDUSTRIES_DATA, FEATURES_DATA } from "@/lib/catalog";
import { AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return INDUSTRIES_DATA.map((i) => ({ slug: i.slug }));
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRIES_DATA.find((i) => i.slug === slug);
  if (!industry) notFound();

  const matchingFeatures = FEATURES_DATA.filter((f) => industry.recommendedModules.includes(f.title));

  return (
    <main className="bg-white dark:bg-[#081A38]">
      <section className="border-b border-[#E0E3E7] bg-[#F7F8FC] py-16 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#12558B]/10 px-3.5 py-1 text-xs font-bold tracking-wider text-[#12558B] dark:bg-white/10 dark:text-[#F3B639]">
            INDUSTRY SOLUTION
          </span>
          <h1 className="mt-4 text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-5xl">
            Hotel Management Software for {industry.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-lg">
            {industry.tagline}
          </p>
          <div className="mt-6">
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F3B639] px-6 py-3.5 text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
            >
              Book a Demo for {industry.title} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-7 dark:border-white/15 dark:bg-[#0E2D5E]">
            <h2 className="text-xl font-bold text-[#0E2D5E] dark:text-white">
              Operational Challenges in {industry.title}
            </h2>
            <ul className="mt-5 space-y-3">
              {industry.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-3 text-sm text-[#45495E] dark:text-[#E0E3E7]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#4A2A8A] dark:text-[#F3B639]" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-7 dark:border-white/15 dark:bg-[#0E2D5E]">
            <h2 className="text-xl font-bold text-[#0E2D5E] dark:text-white">How RoomLifter Helps</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{industry.howWeHelp}</p>
            <ul className="mt-5 space-y-2.5">
              {industry.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-[#0E2D5E] dark:text-white">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#12558B] dark:text-[#F3B639]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E0E3E7] bg-[#F7F8FC] py-16 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">
            Recommended Modules for {industry.title}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matchingFeatures.map((feat) => (
              <Link
                key={feat.slug}
                href={`/features/${feat.slug}`}
                className="rounded-xl border border-[#E0E3E7] bg-white p-5 transition hover:border-[#12558B] dark:border-white/15 dark:bg-[#081A38] dark:hover:border-[#F3B639]"
              >
                <h3 className="font-bold text-[#0E2D5E] dark:text-white">{feat.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">{feat.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
