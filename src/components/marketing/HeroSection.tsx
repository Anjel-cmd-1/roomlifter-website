import React from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  imageUrl: string;
  imageAlt: string;
}

export function HeroSection({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  imageUrl,
  imageAlt,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E0E3E7] bg-gradient-to-br from-[#F7F8FC] via-white to-[#EEF3FA] py-16 dark:border-white/15 dark:from-[#081A38] dark:via-[#0E2D5E] dark:to-[#12386E] lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 xl:gap-20">
        <div className="space-y-6 lg:col-span-5 lg:-translate-x-4 xl:-translate-x-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E0E3E7] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#12558B] shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
            <Layers className="h-3.5 w-3.5" />
            Hotel Management Software Platform
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-5xl lg:text-[46px] lg:leading-[1.12] xl:text-[50px]">
            {headline.startsWith("Smarter Hotel Operations.") ? (
              <>
                <span className="lg:whitespace-nowrap">Smarter Hotel Operations.</span>
                {headline.slice("Smarter Hotel Operations.".length)}
              </>
            ) : (
              headline
            )}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
            {subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F3B639] px-6 py-3.5 text-sm font-bold text-[#0E2D5E] shadow-sm transition hover:bg-[#F7D481]"
            >
              {primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/features/front-desk-grid"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E0E3E7] bg-white px-6 py-3.5 text-sm font-semibold text-[#0E2D5E] transition hover:bg-[#F7F8FC] dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              {secondaryCta}
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-7 lg:translate-x-20 xl:translate-x-24">
          {/* Subtle ambient glow behind the dashboard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full bg-[#12558B]/12 blur-3xl dark:bg-[#12558B]/30"
          />
          <div className="relative">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="h-auto w-full object-contain drop-shadow-[0_32px_64px_rgba(14,45,94,0.24)] lg:w-[108%] lg:max-w-none dark:drop-shadow-[0_32px_64px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
