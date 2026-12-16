"use client";

import React, { useState, useEffect } from "react";
import { Upload, RotateCcw, Save } from "lucide-react";

export default function HeroBannerAdminPage() {
  const [hero, setHero] = useState({
    headline: "",
    subheadline: "",
    primaryCta: "",
    secondaryCta: "",
    imageUrl: "/brand/hero-dashboard.svg",
    imageAlt: "",
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/hero")
      .then((r) => r.json())
      .then((data) => {
        if (data) setHero(data);
      });
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "hero");

    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (res.ok && data.url) {
      setPreviewUrl(data.url);
      setHero((prev) => ({ ...prev, imageUrl: data.url }));
      setStatusMsg("Image uploaded. Click Save & Publish to apply live.");
    } else {
      setStatusMsg(data.error || "Image upload failed.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/admin/hero", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(hero),
    });
    setSaving(false);
    setStatusMsg(res.ok ? "Hero banner published to homepage." : "Failed to save changes.");
  };

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">Hero Banner Management</h1>

      {statusMsg && (
        <div className="rounded-lg border border-[#12558B]/30 bg-[#12558B]/10 px-4 py-3 text-sm text-[#0E2D5E] dark:text-white">
          {statusMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#0E2D5E] dark:text-white">
            Current / Preview Hero Image
          </label>
          <div className="overflow-hidden rounded-xl border border-[#E0E3E7] bg-[#F7F8FC] dark:border-white/15 dark:bg-[#081A38]">
            <img
              src={previewUrl || hero.imageUrl}
              alt={hero.imageAlt || "Hero preview"}
              className="max-h-72 w-full object-contain"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#12558B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0E2D5E]">
              <Upload className="h-4 w-4" />
              Upload Replacement Image (PNG, JPG, WebP)
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFileUpload} className="hidden" />
            </label>

            <button
              type="button"
              onClick={() => {
                setPreviewUrl(null);
                setHero((prev) => ({ ...prev, imageUrl: "/brand/hero-dashboard.svg" }));
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E0E3E7] px-4 py-2 text-xs font-semibold text-[#45495E] dark:border-white/20 dark:text-[#E0E3E7]"
            >
              <RotateCcw className="h-4 w-4" />
              Restore Default Image
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Image Alternative Text</label>
          <input
            type="text"
            required
            value={hero.imageAlt}
            onChange={(e) => setHero({ ...hero, imageAlt: e.target.value })}
            className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Hero Headline</label>
          <input
            type="text"
            required
            value={hero.headline}
            onChange={(e) => setHero({ ...hero, headline: e.target.value })}
            className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#0E2D5E] dark:text-white">Supporting Paragraph</label>
          <textarea
            rows={3}
            required
            value={hero.subheadline}
            onChange={(e) => setHero({ ...hero, subheadline: e.target.value })}
            className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F3B639] px-6 py-3 text-sm font-bold text-[#0E2D5E] hover:bg-[#F7D481]"
        >
          <Save className="h-4 w-4" />
          {saving ? "Publishing..." : "Save & Publish Changes"}
        </button>
      </form>
    </div>
  );
}
