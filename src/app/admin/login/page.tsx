"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
      } else if (data.mustChangePassword) {
        router.push("/admin/security?required=1");
      } else {
        router.push("/admin");
      }
    } catch {
      setError("Network error during sign-in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F8FC] px-4 dark:bg-[#081A38]">
      <div className="w-full max-w-md rounded-2xl border border-[#E0E3E7] bg-white p-8 shadow-sm dark:border-white/15 dark:bg-[#0E2D5E]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E2D5E] text-[#F3B639] dark:bg-white/10">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0E2D5E] dark:text-white">RoomLifter Admin</h1>
            <p className="text-xs text-[#45495E] dark:text-[#E0E3E7]">Private Administrative Console</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          {error && (
            <div role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#0E2D5E] dark:text-white">Username</label>
            <input
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#0E2D5E] dark:text-white">Password</label>
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#F3B639] py-3 text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
          >
            {loading ? "Authenticating..." : "Sign In to Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  );
}
