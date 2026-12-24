import React from "react";

export const metadata = {
  title: "Privacy Policy | RoomLifter",
  description: "RoomLifter Privacy Policy and data handling practices.",
};

export default function PrivacyPolicyRoutePage() {
  return (
    <main className="bg-[#F7F8FC] py-16 text-[#0E2D5E] dark:bg-[#081A38] dark:text-white lg:py-24">
      <article className="mx-auto max-w-3xl rounded-2xl border border-[#E0E3E7] bg-white p-8 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E] sm:p-12">
        <header className="border-b border-[#E0E3E7] pb-6 dark:border-white/15">
          <p className="text-xs font-bold uppercase tracking-wider text-[#12558B] dark:text-[#F7D481]">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0E2D5E] dark:text-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#45495E] dark:text-[#E0E3E7]/80">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </header>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7] sm:text-base">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#0E2D5E] dark:text-white">
              1. Information We Collect
            </h2>
            <p>
              RoomLifter collects contact and property details submitted through our demo and
              inquiry forms solely to schedule product consultations, respond to business requests,
              and support prospective hospitality clients.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#0E2D5E] dark:text-white">
              2. How We Use Your Information
            </h2>
            <p>
              Submitted inquiry records are used exclusively to communicate regarding RoomLifter
              services, onboarding, and requested product demonstrations. We do not sell your
              personal or property data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#0E2D5E] dark:text-white">
              3. Data Retention &amp; Requests
            </h2>
            <p>
              Inquiry records are stored securely in our administrative database. To request
              updates, corrections, or deletion of your submitted information, please reach out via
              our Contact Us page.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

