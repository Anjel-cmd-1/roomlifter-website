
import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { FEATURES_DATA } from "@/lib/catalog";
import { FrontDeskWalkthrough } from "@/components/marketing/FrontDeskWalkthrough";
import { HousekeepingWalkthrough } from "@/components/marketing/HousekeepingWalkthrough";
import { HousekeepingDetails } from "@/components/marketing/HousekeepingDetails";
import { NightAuditWalkthrough } from "@/components/marketing/NightAuditWalkthrough";
import { MultiPropertyWalkthrough } from "@/components/marketing/MultiPropertyWalkthrough";
import { FoodPosWalkthrough } from "@/components/marketing/FoodPosWalkthrough";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Layers,
  MessageSquare,
  Monitor,
  ShieldCheck,
  Sparkles, 
  Star,
  Users,
  BedDouble,
  ClipboardCheck,
  Utensils,
  Receipt,
  CalendarDays,
  Wifi,
  Building2,
  CircleAlert,
  Check,
  X,
} from "lucide-react";

export function generateStaticParams() {
  return FEATURES_DATA.map((feature) => ({
    slug: feature.slug,
  }));
}

const frontDeskTabs = [
  {
    number: "01",
    title: "Visual Room Calendar",
    subtitle: "Manage reservations at a glance",
    description:
      "View room availability, upcoming arrivals, occupied rooms and expected check-outs through a clear visual room calendar.",
    points: [
      "View room reservations across multiple days.",
      "Identify available and occupied rooms quickly.",
      "Keep track of arrivals and expected departures.",
      "Make room allocation easier for reception staff.",
    ],
    icon: CalendarDays,
  },
  {
    number: "02",
    title: "Guest Check-In",
    subtitle: "A smoother arrival experience",
    description:
      "Organize guest information, reservation details and check-in activities in one convenient front desk workflow.",
    points: [
      "Access guest and reservation information.",
      "Record guest identity details.",
      "Manage individual and group reservations.",
      "Keep check-in information organized.",
    ],
    icon: Users,
  },
  {
    number: "03",
    title: "Live Room Status",
    subtitle: "Know what is happening on every floor",
    description:
      "Get a clear view of room occupancy, housekeeping readiness and rooms requiring attention.",
    points: [
      "View room status by floor or category.",
      "Identify rooms awaiting cleaning.",
      "Keep maintenance-related room information visible.",
      "Coordinate reception and housekeeping activities.",
    ],
    icon: BedDouble,
  },
  {
    number: "04",
    title: "Restaurant & Room Billing",
    subtitle: "Keep guest charges connected",
    description:
      "Bring room-related expenses and additional guest charges together to support a more organized checkout process.",
    points: [
      "Keep room and guest billing information organized.",
      "Track additional service charges.",
      "Review guest expenses before checkout.",
      "Support a clearer billing and payment process.",
    ],
    icon: Receipt,
  },
];

const comparisonProblems = [
  "Reservations scattered across paper registers and spreadsheets.",
  "Reception staff repeatedly checking room availability manually.",
  "Unclear housekeeping status during busy check-in periods.",
  "Restaurant and additional guest charges getting missed.",
  "Difficult shift handovers and payment reconciliation.",
];

const comparisonSolutions = [
  "A centralized visual room calendar.",
  "Clear reservation and room availability information.",
  "Connected room and housekeeping status visibility.",
  "Organized guest billing and additional charges.",
  "Better visibility into daily front desk activities.",
];

const coreCapabilities = [
  {
    icon: CalendarDays,
    title: "Visual Room Calendar",
    description:
      "See room availability, reservations, arrivals and departures in a single organized view.",
  },
  {
    icon: Users,
    title: "Guest Management",
    description:
      "Keep guest profiles, reservation details and stay information accessible to reception staff.",
  },
  {
    icon: ClipboardCheck,
    title: "Guest Check-In & Check-Out",
    description:
      "Organize guest arrival, room allocation and departure activities through a consistent workflow.",
  },
  {
    icon: BedDouble,
    title: "Room Status Management",
    description:
      "Monitor occupancy, housekeeping readiness and room maintenance information.",
  },
  {
    icon: Receipt,
    title: "Room Billing & Folios",
    description:
      "Keep room charges and additional guest expenses organized for a clearer checkout experience.",
  },
  {
    icon: CreditCard,
    title: "Payment Tracking",
    description:
      "Maintain visibility into guest payments, outstanding balances and billing records.",
  },
  {
    icon: FileText,
    title: "Invoices & Reports",
    description:
      "Access organized billing records and operational information for daily management.",
  },
  {
    icon: ShieldCheck,
    title: "Staff Access & Accountability",
    description:
      "Support more organized front desk operations with appropriate staff access and activity records.",
  },
];

const faqs = [
  {
    question: "How does the visual room calendar help reception staff?",
    answer:
      "A visual room calendar makes it easier to understand room availability, reservations, arrivals and departures without switching between multiple registers or spreadsheets.",
  },
  {
    question: "Can staff manage guest check-ins and check-outs?",
    answer:
      "The front desk workflow is designed to organize guest information, reservation details, room allocation and departure activities in one place.",
  },
  {
    question: "Can reception staff see housekeeping room status?",
    answer:
      "Room status visibility helps reception coordinate with housekeeping and identify rooms that may need cleaning, inspection or maintenance attention.",
  },
  {
    question: "How can restaurant and room charges be managed?",
    answer:
      "Guest billing information can be organized so that room charges and additional services are easier to review during checkout. The exact integration depends on the modules enabled in your RoomLifter setup.",
  },
  {
    question: "Is the Front Desk & Grid module suitable for small hotels?",
    answer:
      "A centralized front desk workflow can help small hotels, boutique properties, resorts and other accommodation businesses organize reservations and everyday reception activities.",
  },
  {
    question: "Can I see the Front Desk & Grid workflow before choosing it?",
    answer:
      "Yes. Book a RoomLifter walkthrough to explore the interface and understand how the module can fit your property's operational requirements.",
  },
];

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "multi-kitchen-kot") {
    redirect("/features/foodpos#kot");
  }
  if (slug === "in-room-dining" || slug === "in-room-qr-dining") {
    redirect("/features/foodpos#qr-dining");
  }
  if (slug === "recipe-inventory") {
    redirect("/features/foodpos#inventory");
  }

  const resolvedSlug =
    slug === "multi-property"
      ? "multi-property-crs"
      : slug === "foodpos"
        ? "native-foodpos"
        : slug;
  const feature = FEATURES_DATA.find((item) => item.slug === resolvedSlug);

  if (!feature) notFound();

  const isFrontDesk = slug === "front-desk-grid";

  const related = FEATURES_DATA.filter((item) =>
    feature.relatedSlugs?.includes(item.slug)
  );

  const trustItems = [
    { icon: Star, label: "Hotel Operations Platform" },
    { icon: Clock, label: "Simplified Daily Workflows" },
    { icon: ShieldCheck, label: "Organized Guest Records" },
    { icon: CreditCard, label: "Connected Billing" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#0E2D5E] transition-colors duration-300 dark:bg-[#081A38] dark:text-white">

      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="relative overflow-hidden border-b border-[#E0E3E7] bg-gradient-to-br from-[#F7F8FC] via-white to-[#EEF3FA] dark:border-white/15 dark:from-[#081A38] dark:via-[#0E2D5E] dark:to-[#12386E]">

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#F3B639]/10 blur-3xl" />
          <div className="absolute -left-40 top-60 h-96 w-96 rounded-full bg-[#12558B]/10 blur-3xl dark:bg-[#12558B]/20" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pb-20 lg:pt-16">

          <div className="mx-auto max-w-4xl text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#E0E3E7] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#12558B] shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
              <Layers className="h-4 w-4" />
              {feature.category}
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0E2D5E] dark:text-white sm:text-5xl lg:text-6xl">
              {feature.title}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#45495E] dark:text-[#E0E3E7] sm:text-lg">
              {feature.overview}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {trustItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E0E3E7] bg-white/90 px-4 py-2.5 text-xs font-medium text-[#45495E] shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-[#E0E3E7]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#12558B] dark:text-[#F7D481]" />
                    {item.label}
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

              <Link
                href="/book-demo"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F3B639] px-7 py-4 text-sm font-bold text-[#0E2D5E] shadow-sm transition hover:-translate-y-1 hover:bg-[#F7D481] sm:w-auto"
              >
                <Calendar className="h-4 w-4" />
                Book a Live Walkthrough
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E0E3E7] bg-white px-7 py-4 text-sm font-semibold text-[#0E2D5E] transition hover:-translate-y-1 hover:bg-[#F7F8FC] dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 sm:w-auto"
              >
                <MessageSquare className="h-4 w-4" />
                Contact Our Team
              </Link>

            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mx-auto mt-16 w-full max-w-[1500px]">

            <div className="mb-4 flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0E2D5E] dark:text-white">
                <Monitor className="h-4 w-4 text-[#12558B] dark:text-[#F7D481]" />
                {isFrontDesk ? "Front Desk Dashboard Preview" : "Product Interface Preview"}
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#45495E] dark:text-[#E0E3E7]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Product Preview
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E0E3E7] bg-white shadow-[0_25px_80px_-20px_rgba(14,45,94,0.22)] dark:border-white/15 dark:bg-[#0E2D5E]">

              <div className="flex h-12 items-center justify-between border-b border-[#E0E3E7] bg-[#F7F8FC] px-4 dark:border-white/10 dark:bg-[#081A38] sm:px-6">

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>

                <div className="hidden max-w-md flex-1 justify-center sm:flex">
                  <div className="w-full truncate rounded-md border border-[#E0E3E7] bg-white px-4 py-1.5 text-center text-[11px] text-[#45495E] dark:border-white/10 dark:bg-[#0E2D5E] dark:text-[#E0E3E7]">
                    roomlifter.in/app/pms/{feature.slug}
                  </div>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-[#12558B] dark:text-[#F7D481] sm:text-xs">
                  RoomLifter
                </span>
              </div>

              <div className="bg-[#F7F8FC] p-2 dark:bg-[#081A38] sm:p-5 lg:p-7">
                <div className="overflow-hidden rounded-lg border border-[#E0E3E7] bg-white shadow-sm dark:border-white/10 dark:bg-[#0E2D5E]">
                  <img
                    src={
                      feature.slug === "housekeeping" || feature.slug === "housekeeping-app"
                        ? "/brand/housekeeping-dashboard.jpg"
                        : feature.slug === "night-audit-reports"
                          ? "/brand/night-audit-dashboard.png"
                          : feature.slug === "multi-property-crs" || feature.slug === "multi-property"
                            ? "/brand/multi-property-dashboard.jpg"
                            : feature.slug === "native-foodpos" || feature.slug === "foodpos"
                              ? "/brand/foodpos-hero.jpg"
                              : "/brand/hero-dashboard.png"
                    }
                    alt={`${feature.title} software interface preview`}
                    className="block h-auto w-full object-contain"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Quick Highlights */}
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

            {[
              { value: "01", label: "Centralized Reservations" },
              { value: "02", label: "Organized Guest Check-In" },
              { value: "03", label: "Room Status Visibility" },
              { value: "04", label: "Connected Operations" },
            ].map((item) => (
              <div
                key={item.value}
                className="rounded-2xl border border-[#E0E3E7] bg-white/90 p-5 text-center shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5 sm:p-6"
              >
                <div className="text-3xl font-extrabold text-[#0E2D5E] dark:text-[#F7D481] sm:text-4xl">
                  {item.value}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          FRONT DESK ONLY: INTERACTIVE WALKTHROUGH CONTENT
      ====================================================== */}
      {isFrontDesk && (
        <>
          <FrontDeskWalkthrough />
          {/* Workflow Introduction */}
          <section className="bg-white py-20 dark:bg-[#081A38] sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

              <div className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#12558B] dark:text-[#F7D481]">
                  Front Desk Experience
                </p>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
                  Everything Your Reception Team Needs, in One Place
                </h2>

                <p className="mt-5 text-base leading-8 text-[#45495E] dark:text-[#E0E3E7]">
                  From room reservations and guest arrivals to room status and billing, bring your everyday front desk activities into one connected workspace.
                </p>
              </div>

              <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                {frontDeskTabs.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.number}
                      className="group rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#F3B639]/70 hover:shadow-xl dark:border-white/10 dark:bg-[#0E2D5E]"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#12558B] shadow-sm dark:bg-white/10 dark:text-[#F7D481]">
                          <Icon className="h-6 w-6" />
                        </div>

                        <span className="text-3xl font-extrabold text-[#12558B]/20 dark:text-white/20">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-6 text-lg font-bold text-[#0E2D5E] dark:text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs font-semibold text-[#12558B] dark:text-[#F7D481]">
                        {item.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-7 text-[#45495E] dark:text-[#E0E3E7]">
                        {item.description}
                      </p>

                      <ul className="mt-5 space-y-3">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-6 text-[#45495E] dark:text-[#E0E3E7]"
                          >
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#12558B] dark:text-[#F7D481]" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}

              </div>
            </div>
          </section>

        </>
      )}

      {/* =====================================================
          EXISTING CAPABILITIES & BENEFITS
      ====================================================== */}
      <section className="bg-white py-20 dark:bg-[#081A38] sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">

          <div className="rounded-3xl border border-[#E0E3E7] bg-[#F7F8FC] p-7 dark:border-white/10 dark:bg-[#0E2D5E] sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#12558B] dark:bg-white/10 dark:text-[#F7D481]">
                <Layers className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#12558B] dark:text-[#F7D481]">
                  What You Get
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#0E2D5E] dark:text-white">
                  Main Capabilities
                </h2>
              </div>
            </div>

            <ul className="mt-8 space-y-5">
              {feature.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm leading-6 text-[#45495E] dark:text-[#E0E3E7]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#12558B] dark:text-[#F7D481]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E0E3E7] bg-[#F7F8FC] p-7 dark:border-white/10 dark:bg-[#0E2D5E] sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#12558B] dark:bg-white/10 dark:text-[#F7D481]">
                <Sparkles className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#12558B] dark:text-[#F7D481]">
                  Real Results
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#0E2D5E] dark:text-white">
                  Practical Benefits
                </h2>
              </div>
            </div>

            <ul className="mt-8 space-y-5">
              {feature.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-[#45495E] dark:text-[#E0E3E7]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#12558B] dark:text-[#F7D481]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* =====================================================
          WORKFLOW
      ====================================================== */}
      <section className="border-y border-[#E0E3E7] bg-[#F7F8FC] py-20 dark:border-white/10 dark:bg-[#0E2D5E]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#12558B] dark:text-[#F7D481]">
              Simple & Efficient
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
              How the Workflow Operates
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#45495E] dark:text-[#E0E3E7]">
              A streamlined process designed to make everyday hotel operations simpler, faster and more organized.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {feature.workflow.map((item, index) => (
              <div
                key={item.step}
                className="group rounded-2xl border border-[#E0E3E7] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#F3B639]/70 hover:shadow-xl dark:border-white/10 dark:bg-[#081A38]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-[#12558B]/20 dark:text-white/20">
                    0{index + 1}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[#12558B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-[#F7D481]" />
                </div>

                <h3 className="mt-5 text-base font-bold text-[#0E2D5E] dark:text-white">
                  {item.step}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#45495E] dark:text-[#E0E3E7]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(feature.slug === "housekeeping" || feature.slug === "housekeeping-app") && (
        <HousekeepingWalkthrough />
      )}

      {feature.slug === "night-audit-reports" && <NightAuditWalkthrough />}

      {(feature.slug === "multi-property-crs" || feature.slug === "multi-property") && (
        <MultiPropertyWalkthrough />
      )}

      {(feature.slug === "native-foodpos" || feature.slug === "foodpos") && (
        <FoodPosWalkthrough />
      )}

      {/* =====================================================
          RELATED MODULES
      ====================================================== */}
      {related.length > 0 && (
        <section className="bg-white py-20 dark:bg-[#081A38] sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#12558B] dark:text-[#F7D481]">
                  Connected Experience
                </p>

                <h2 className="mt-3 text-2xl font-bold text-[#0E2D5E] dark:text-white sm:text-3xl">
                  Connected RoomLifter Modules
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-[#45495E] dark:text-[#E0E3E7]">
                  Explore other tools that work together to create a more connected property management experience.
                </p>
              </div>

              <Link
                href="/features"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#12558B] transition hover:gap-3 dark:text-[#F7D481]"
              >
                Explore All Features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/features/${item.slug}`}
                  className="group rounded-2xl border border-[#E0E3E7] bg-[#F7F8FC] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#F3B639]/70 hover:shadow-xl dark:border-white/10 dark:bg-[#0E2D5E]"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#12558B] dark:bg-white/10 dark:text-[#F7D481]">
                      <Layers className="h-5 w-5" />
                    </div>

                    <ArrowUpRight className="h-5 w-5 text-[#45495E] transition group-hover:-translate-y-1 group-hover:translate-x-1 dark:text-[#E0E3E7]" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#0E2D5E] group-hover:text-[#12558B] dark:text-white dark:group-hover:text-[#F7D481]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#45495E] dark:text-[#E0E3E7]">
                    {item.shortDesc}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#12558B] dark:text-[#F7D481]">
                    Explore Module
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          FINAL CTA
      ====================================================== */}
      <section className="bg-white px-5 pb-20 dark:bg-[#081A38] sm:px-8 sm:pb-24 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#0E2D5E] px-7 py-14 text-center shadow-xl sm:px-12 sm:py-16">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#F3B639]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#12558B]/30 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-[#F7D481]">
              <Sparkles className="h-4 w-4" />
              Discover RoomLifter
            </span>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Modernize Your Hotel Operations?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#E0E3E7] sm:text-base">
              See how RoomLifter connects front desk activities, guest management and daily property operations in one platform.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/book-demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F3B639] px-7 py-4 text-sm font-bold text-[#0E2D5E] transition hover:bg-[#F7D481]"
              >
                Book Your Free Demo
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact Our Team
                <MessageSquare className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {(feature.slug === "housekeeping" || feature.slug === "housekeeping-app") && (
        <HousekeepingDetails />
      )}
    </main>
  );
}
