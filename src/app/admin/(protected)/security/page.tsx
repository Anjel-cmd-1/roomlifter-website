"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function AdminSecurityContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const required = searchParams.get("required") === "1";

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (newPassword !== confirmPassword) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    const res = await fetch("/api/admin/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || "Password update failed.");
    } else {
      setMessage("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      if (required) router.push("/admin");
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">Account Security &amp; Password</h1>

      {required && (
        <div className="rounded-lg border border-[#F3B639] bg-[#F3B639]/15 p-4 text-xs font-semibold text-[#0E2D5E] dark:text-[#F7D481]">
          Security Requirement: You must update the initial administrator password before accessing other administrative modules.
        </div>
      )}

      {message && (
        <div className="rounded-lg border border-[#12558B]/30 bg-[#12558B]/10 p-3.5 text-sm text-[#0E2D5E] dark:text-white">
          {message}
        </div>
      )}

      <form onSubmit={handleChangePassword} className="space-y-4 rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0E2D5E] dark:text-white">Current Password</label>
          <input
            required
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0E2D5E] dark:text-white">New Password (min 8 characters)</label>
          <input
            required
            type="password"
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0E2D5E] dark:text-white">Confirm New Password</label>
          <input
            required
            type="password"
            minLength={8}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[#F3B639] px-6 py-3 text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
        >
          Update Administrator Password
        </button>
      </form>
    </div>
  );
}

export default function AdminSecurityPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-[#45495E]">Loading...</div>}>
      <AdminSecurityContent />
    </Suspense>
  );
}
