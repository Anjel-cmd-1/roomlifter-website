import React from "react";
import {
  Smartphone,
  QrCode,
  Shirt,
  Sparkles,
  Wrench,
  Coffee,
  CheckCircle2,
  XCircle,
  Layers,
  SlidersHorizontal,
  Cpu,
} from "lucide-react";

const CORE_CAPABILITIES = [
  {
    icon: Smartphone,
    title: "1-Tap Mobile Status Toggles",
    desc: "Large high-contrast buttons for Clean, Dirty, In-Progress, and Inspected. Works smoothly on budget Android smartphones over hotel Wi-Fi or mobile data.",
  },
  {
    icon: QrCode,
    title: "Door QR Audit Checklist",
    desc: "Place discreet QR code stickers inside room doors or behind wardrobes. Staff scan the QR upon entry to load the room-specific cleaning checklist.",
  },
  {
    icon: Shirt,
    title: "Commercial Dhobi Ledger",
    desc: "Track daily outbound and inbound linen. Auto-calculate washing costs per piece and detect vendor shortages before settling monthly laundry invoices.",
  },
  {
    icon: Sparkles,
    title: "VIP Early Arrival Priority",
    desc: "Front desk can flag urgent rooms for guests arriving on morning flights. The room automatically jumps to the top of the floor boy's queue.",
  },
  {
    icon: Wrench,
    title: "Out-of-Order Maintenance",
    desc: "Block rooms undergoing AC repair, plumbing, or painting. Set return dates and prevent front desk receptionists from assigning defective rooms.",
  },
  {
    icon: Coffee,
    title: "Minibar & Amenity Consumption",
    desc: "Housekeepers record consumed soda cans, snacks, or extra mineral water bottles directly from the room, posting charges to the folio before checkout.",
  },
];

const IDEAL_FOR = [
  {
    title: "Multi-Floor Properties (10 to 150 Rooms)",
    desc: "Hotels, resorts, havelis, and retreats where floor boys work on multiple levels and calling on intercom creates lobby noise.",
  },
  {
    title: "Suffering Guest Lobby Waiting Complaints",
    desc: "You experience guest frustration during 11 AM – 1 PM checkout/check-in overlap because rooms take too long to verify.",
  },
  {
    title: "Losing Money on Dhobi / Laundry Shortages",
    desc: "You spend thousands annually replacing lost bedsheets and towels due to lack of dispatch records.",
  },
  {
    title: "High Floor Staff Turnover",
    desc: "You need an intuitive icon-driven mobile interface that requires zero English fluency or complex technical training.",
  },
];

const NOT_SUITABLE_FOR = [
  {
    title: "Tiny 3-Room Homestays",
    desc: "Properties where the owner personally cleans and inspects rooms and does not employ separate floor or laundry staff.",
  },
  {
    title: "Hotels Banning Smartphone Usage for Staff",
    desc: "Operations where floor boys are strictly prohibited from carrying mobile devices during shifts.",
  },
  {
    title: "Hotels with Zero Wi-Fi or Mobile Signal on Guest Floors",
    desc: "Properties built in deep basement structures with zero connectivity on accommodation corridors.",
  },
];

const TECH_SPECS = [
  {
    category: "Supported Staff Devices",
    detail: "Android smartphones (Android 8.0+), iPhones, budget Android tablets, desktop browsers (Chrome, Edge, Safari).",
  },
  {
    category: "Door QR Code Compatibility",
    detail: "Standard QR code generation printable on adhesive paper, acrylic door standees, or PVC keycard tags.",
  },
  {
    category: "Network Bandwidth Usage",
    detail: "Ultra-lightweight PWA architecture (< 200 KB initial load). Functions seamlessly on 2G/3G/4G networks or spotty floor Wi-Fi.",
  },
  {
    category: "Linen & Laundry Tracking",
    detail: "LinenTrack ledger with itemized challan generation (Bedsheets, Duvet covers, Bath towels, Hand towels, Pillow covers).",
  },
  {
    category: "Maintenance Ticketing",
    detail: "Photo upload via mobile camera, priority tags (Low, Medium, Critical), technician assignment, resolution timestamping.",
  },
  {
    category: "Language Accessibility",
    detail: "Visual icon-based navigation with Hindi and English interface toggles for floor staff convenience.",
  },
  {
    category: "Role-Based Staff Access",
    detail: "Independent permission tiers for Room Attendants, Floor Supervisors, Executive Housekeeper, and General Manager.",
  },
];

export function HousekeepingDetails() {
  return (
    <>
      {/* 1. CORE CAPABILITIES */}
      <section className="border-t border-[#E0E3E7] bg-[#F7F8FC] py-16 dark:border-white/15 dark:bg-[#081A38] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
              <Layers className="h-3.5 w-3.5" />
              Core Capabilities
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
              Built for Real{" "}
              <span className="text-[#12558B] dark:text-[#F3B639]">Hotel Floor Realities</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
              Designed with large touch buttons and minimal text so room boys with any education
              level can use it effortlessly.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E0E3E7] bg-white p-6 shadow-sm transition hover:border-[#12558B]/40 hover:shadow-md dark:border-white/15 dark:bg-[#0E2D5E]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#12558B]/10 text-[#12558B] dark:bg-white/10 dark:text-[#F3B639]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0E2D5E] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. SUITABILITY GUIDE */}
      <section className="border-t border-[#E0E3E7] bg-white py-16 dark:border-white/15 dark:bg-[#0E2D5E] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Suitability Guide
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
              Is RoomLifter Housekeeping{" "}
              <span className="text-[#12558B] dark:text-[#F3B639]">Right for You?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
              Built specifically to eliminate floor friction for small to mid-sized Indian hospitality
              properties.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Ideal For */}
            <div className="rounded-2xl border border-emerald-500/30 bg-[#F7F8FC] p-6 dark:border-emerald-400/25 dark:bg-[#081A38] sm:p-8">
              <div className="flex items-center gap-2 text-base font-bold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
                Ideal For Your Property If:
              </div>
              <ul className="mt-5 space-y-4">
                {IDEAL_FOR.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="text-[#45495E] dark:text-[#E0E3E7]">
                      <span className="font-bold text-[#0E2D5E] dark:text-white">
                        {item.title}:
                      </span>{" "}
                      {item.desc}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not Suitable For */}
            <div className="rounded-2xl border border-rose-500/30 bg-[#F7F8FC] p-6 dark:border-rose-400/25 dark:bg-[#081A38] sm:p-8">
              <div className="flex items-center gap-2 text-base font-bold text-rose-700 dark:text-rose-400">
                <XCircle className="h-5 w-5" />
                Not Suitable For You If:
              </div>
              <ul className="mt-5 space-y-4">
                {NOT_SUITABLE_FOR.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-sm">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    <div className="text-[#45495E] dark:text-[#E0E3E7]">
                      <span className="font-bold text-[#0E2D5E] dark:text-white">
                        {item.title}:
                      </span>{" "}
                      {item.desc}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL SPECIFICATIONS */}
      <section className="border-t border-[#E0E3E7] bg-[#F7F8FC] py-16 dark:border-white/15 dark:bg-[#081A38] lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12558B]/20 bg-[#12558B]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#12558B] dark:border-white/15 dark:bg-white/10 dark:text-[#F7D481]">
              <Cpu className="h-3.5 w-3.5" />
              System Specs
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
              Technical Specifications &amp;{" "}
              <span className="text-[#12558B] dark:text-[#F3B639]">Device Support</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
              Runs effortlessly on any device your staff already owns. No costly specialized
              industrial handhelds required.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E0E3E7] bg-white shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
            <div className="grid grid-cols-1 border-b border-[#E0E3E7] bg-[#F7F8FC] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#0E2D5E] dark:border-white/15 dark:bg-[#081A38] dark:text-[#F7D481] sm:grid-cols-12">
              <div className="sm:col-span-4">Specification Category</div>
              <div className="mt-1 sm:col-span-8 sm:mt-0">Standards &amp; Capabilities Supported</div>
            </div>
            <div className="divide-y divide-[#E0E3E7] dark:divide-white/10">
              {TECH_SPECS.map((spec) => (
                <div
                  key={spec.category}
                  className="grid grid-cols-1 gap-2 px-6 py-4 text-sm sm:grid-cols-12 sm:gap-4"
                >
                  <div className="font-semibold text-[#0E2D5E] dark:text-white sm:col-span-4">
                    {spec.category}
                  </div>
                  <div className="text-[#45495E] dark:text-[#E0E3E7] sm:col-span-8">
                    {spec.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
