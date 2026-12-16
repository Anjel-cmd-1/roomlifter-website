"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Image as ImageIcon,
  DollarSign,
  FileText,
  Shield,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Inquiries", href: "/admin/inquiries", icon: Inbox },
  { label: "Hero Banner Management", href: "/admin/hero", icon: ImageIcon },
  { label: "Pricing & Comparison", href: "/admin/pricing", icon: DollarSign },
  { label: "Blog Management", href: "/admin/blog", icon: FileText },
  { label: "Change Password", href: "/admin/security", icon: Shield },
];

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-[#F7F8FC] dark:bg-[#081A38]">
      <aside className="w-64 shrink-0 border-r border-[#E0E3E7] bg-[#0E2D5E] p-5 text-white">
        <div className="mb-8 flex items-center justify-between">
          <img src="/brand/logo-dark.png" alt="RoomLifter Admin" className="h-11 w-auto object-contain" />
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#F3B639] text-[#0E2D5E]"
                    : "text-[#E0E3E7] hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 border-t border-white/15 pt-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold text-[#F7D481] hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 p-6 lg:p-10">{children}</div>
    </div>
  );
}
