"use client";

import React, { useState, useEffect } from "react";
import { Trash2, Download } from "lucide-react";

interface InquiryRecord {
  id: string;
  type: string;
  fullName: string;
  email: string;
  phone: string | null;
  hotelName: string | null;
  propertyType: string | null;
  roomCount: number | null;
  location: string | null;
  modules: string[];
  preferredTime: string | null;
  subject: string | null;
  message: string | null;
  status: string;
  internalNotes: string | null;
  createdAt: string;
}

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<InquiryRecord[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const load = () => {
    fetch("/api/admin/inquiries")
      .then((r) => r.json())
      .then((d) => setItems(Array.isArray(d) ? d : []));
  };

  useEffect(() => {
    load();
  }, []);

  const updateInquiry = async (id: string, status: string, internalNotes?: string) => {
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, internalNotes }),
    });
    load();
  };

  const deleteInquiry = async (id: string) => {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    await fetch(`/api/admin/inquiries?id=${id}`, { method: "DELETE" });
    load();
  };

  const filtered = items.filter((item) => {
    const matchesStatus = statusFilter === "ALL" || item.status === statusFilter;
    const q = search.toLowerCase();
    const matchesQuery =
      !q ||
      item.fullName.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      (item.hotelName || "").toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const exportCsv = () => {
    const headers = ["Type", "Name", "Email", "Phone", "Property", "PropertyType", "Rooms", "Location", "Status", "CreatedAt"];
    const rows = filtered.map((r) =>
      [r.type, r.fullName, r.email, r.phone || "", r.hotelName || "", r.propertyType || "", r.roomCount || "", r.location || "", r.status, r.createdAt]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "roomlifter-inquiries.csv";
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">Demo &amp; Contact Inquiries</h1>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 rounded-lg bg-[#12558B] px-4 py-2 text-xs font-semibold text-white"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          placeholder="Search by name, email, or property..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xs rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#0E2D5E] dark:text-white"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-[#E0E3E7] bg-white px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#0E2D5E] dark:text-white"
        >
          <option value="ALL">All Statuses</option>
          <option value="NEW">New</option>
          <option value="CONTACTED">Contacted</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((inq) => (
          <div
            key={inq.id}
            className={`rounded-2xl border p-5 ${
              inq.status === "NEW"
                ? "border-[#F3B639] bg-white shadow-sm dark:bg-[#0E2D5E]"
                : "border-[#E0E3E7] bg-white dark:border-white/15 dark:bg-[#0E2D5E]"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#4A2A8A]/10 px-2 py-0.5 text-[11px] font-bold text-[#4A2A8A] dark:bg-white/10 dark:text-[#F7D481]">
                    {inq.type}
                  </span>
                  <h2 className="text-base font-bold text-[#0E2D5E] dark:text-white">{inq.fullName}</h2>
                  <span className="text-xs text-[#45495E] dark:text-[#E0E3E7]">({inq.email})</span>
                </div>
                <p className="mt-1 text-xs text-[#45495E] dark:text-[#E0E3E7]">
                  {inq.hotelName ? `${inq.hotelName} • ${inq.propertyType} • ${inq.roomCount} rooms • ${inq.location}` : inq.subject}
                </p>
                {inq.phone && <p className="mt-1 text-xs text-[#12558B] dark:text-[#F3B639]">Phone: {inq.phone}</p>}
                {inq.modules.length > 0 && (
                  <p className="mt-1 text-xs text-[#45495E] dark:text-[#E0E3E7]">
                    Modules: {inq.modules.join(", ")}
                  </p>
                )}
                {inq.message && <p className="mt-2 text-xs text-[#0E2D5E] dark:text-white">Message: {inq.message}</p>}
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={inq.status}
                  onChange={(e) => updateInquiry(inq.id, e.target.value)}
                  className="rounded-lg border border-[#E0E3E7] px-3 py-1.5 text-xs font-semibold dark:border-white/20 dark:bg-[#081A38] dark:text-white"
                >
                  <option value="NEW">New</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="CLOSED">Closed</option>
                </select>
                <button
                  type="button"
                  onClick={() => deleteInquiry(inq.id)}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
