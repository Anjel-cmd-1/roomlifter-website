import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white py-16 dark:bg-[#081A38]">
      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0E2D5E] dark:text-white">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
          RoomLifter collects contact and property details submitted through demo and inquiry forms solely to schedule product consultations, respond to business requests, and support prospective hospitality clients.
        </p>
        <p className="text-sm leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
          Submitted inquiry records are stored securely in our administrative database and are never sold to third parties. To request updates or deletion of your inquiry data, contact us via the Contact Us page.
        </p>
      </div>
    </main>
  );
}
