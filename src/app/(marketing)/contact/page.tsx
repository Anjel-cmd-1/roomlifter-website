"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/public/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "CONTACT", ...form }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit message.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while sending your message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-[#F7F8FC] py-16 dark:bg-[#081A38]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-4xl">Contact RoomLifter</h1>
        <p className="mt-3 text-base text-[#45495E] dark:text-[#E0E3E7]">
          Reach out with product, partnership, or subscription questions.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E0E3E7] bg-white p-6 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E] sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#12558B] dark:text-[#F3B639]" />
              <h2 className="mt-4 text-xl font-bold text-[#0E2D5E] dark:text-white">Message Sent</h2>
              <p className="mt-2 text-sm text-[#45495E] dark:text-[#E0E3E7]">
                Your inquiry has been recorded and routed to the RoomLifter team.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  <AlertCircle className="h-4 w-4" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Name *</label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Subject *</label>
                  <input
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#F3B639] py-3 text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
              >
                {submitting ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
