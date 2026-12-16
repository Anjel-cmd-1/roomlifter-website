"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function AdminPricingPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [addons, setAddons] = useState<any[]>([]);
  const [calc, setCalc] = useState({ isEnabled: true, baseIncludedRooms: 20, extraRoomMonthly: 0 });
  const [newPlan, setNewPlan] = useState({
    name: "",
    slug: "",
    description: "",
    monthlyPrice: "",
    annualPrice: "",
    keyFeaturesText: "",
    propertyFit: "",
    isRecommended: false,
  });
  const [newAddon, setNewAddon] = useState({
    name: "",
    description: "",
    monthlyPrice: "",
    annualPrice: "",
    availability: "Available on all plans",
  });

  const loadAll = () => {
    fetch("/api/admin/pricing")
      .then((r) => r.json())
      .then((data) => {
        setPlans(data.plans || []);
        setAddons(data.addons || []);
        if (data.calcConfig) setCalc(data.calcConfig);
      });
  };

  useEffect(() => {
    loadAll();
  }, []);

  const addPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      newPlan.slug.trim() ||
      newPlan.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    await fetch("/api/admin/pricing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "plan",
        data: {
          ...newPlan,
          slug,
          keyFeatures: newPlan.keyFeaturesText.split("\n").map((s) => s.trim()).filter(Boolean),
        },
      }),
    });
    setNewPlan({
      name: "",
      slug: "",
      description: "",
      monthlyPrice: "",
      annualPrice: "",
      keyFeaturesText: "",
      propertyFit: "",
      isRecommended: false,
    });
    loadAll();
  };

  const addAddon = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/pricing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "addon", data: newAddon }),
    });
    setNewAddon({ name: "", description: "", monthlyPrice: "", annualPrice: "", availability: "Available on all plans" });
    loadAll();
  };

  const saveCalculator = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/pricing", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "calculator", data: calc }),
    });
    loadAll();
  };

  const deleteItem = async (entity: string, id: string) => {
    if (!window.confirm("Confirm deletion?")) return;
    await fetch(`/api/admin/pricing?entity=${entity}&id=${id}`, { method: "DELETE" });
    loadAll();
  };

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">Pricing, Add-Ons &amp; Calculator CMS</h1>

      {/* Create Plan */}
      <form onSubmit={addPlan} className="space-y-4 rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
        <h2 className="text-base font-bold text-[#0E2D5E] dark:text-white">Add Pricing Plan</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            required
            placeholder="Plan Name"
            value={newPlan.name}
            onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Monthly Price (leave blank for Custom)"
            value={newPlan.monthlyPrice}
            onChange={(e) => setNewPlan({ ...newPlan, monthlyPrice: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Annual Price / mo (leave blank for Custom)"
            value={newPlan.annualPrice}
            onChange={(e) => setNewPlan({ ...newPlan, annualPrice: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>
        <input
          required
          placeholder="Short Plan Description"
          value={newPlan.description}
          onChange={(e) => setNewPlan({ ...newPlan, description: e.target.value })}
          className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
        />
        <textarea
          rows={3}
          placeholder="Key Features (one per line)"
          value={newPlan.keyFeaturesText}
          onChange={(e) => setNewPlan({ ...newPlan, keyFeaturesText: e.target.value })}
          className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
        />
        <label className="flex items-center gap-2 text-xs font-medium text-[#0E2D5E] dark:text-white">
          <input
            type="checkbox"
            checked={newPlan.isRecommended}
            onChange={(e) => setNewPlan({ ...newPlan, isRecommended: e.target.checked })}
          />
          Mark as Recommended Plan
        </label>
        <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-[#F3B639] px-5 py-2.5 text-xs font-bold text-[#0E2D5E]">
          <Plus className="h-4 w-4" /> Save Plan
        </button>
      </form>

      {/* Active Plans List */}
      <div className="space-y-3">
        {plans.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border border-[#E0E3E7] bg-white p-4 dark:border-white/15 dark:bg-[#0E2D5E]">
            <div>
              <h3 className="text-sm font-bold text-[#0E2D5E] dark:text-white">{p.name}</h3>
              <p className="text-xs text-[#45495E] dark:text-[#E0E3E7]">
                Monthly: {p.monthlyPrice ?? "Custom"} | Annual: {p.annualPrice ?? "Custom"}
              </p>
            </div>
            <button type="button" onClick={() => deleteItem("plan", p.id)} className="text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add-On Management */}
      <form onSubmit={addAddon} className="space-y-4 rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
        <h2 className="text-base font-bold text-[#0E2D5E] dark:text-white">Add Optional Module Add-On</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            required
            placeholder="Add-On Name"
            value={newAddon.name}
            onChange={(e) => setNewAddon({ ...newAddon, name: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
          <input
            type="number"
            placeholder="Monthly Price"
            value={newAddon.monthlyPrice}
            onChange={(e) => setNewAddon({ ...newAddon, monthlyPrice: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
          <input
            type="number"
            placeholder="Annual Price"
            value={newAddon.annualPrice}
            onChange={(e) => setNewAddon({ ...newAddon, annualPrice: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>
        <input
          required
          placeholder="Add-on Description"
          value={newAddon.description}
          onChange={(e) => setNewAddon({ ...newAddon, description: e.target.value })}
          className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
        />
        <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-[#12558B] px-5 py-2.5 text-xs font-bold text-white">
          <Plus className="h-4 w-4" /> Save Add-On
        </button>

        <div className="space-y-2 pt-4">
          {addons.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-lg border border-[#E0E3E7] p-3 text-xs dark:border-white/15">
              <span className="font-bold text-[#0E2D5E] dark:text-white">{a.name}</span>
              <button type="button" onClick={() => deleteItem("addon", a.id)} className="text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </form>

      {/* Calculator Rules */}
      <form onSubmit={saveCalculator} className="space-y-4 rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
        <h2 className="text-base font-bold text-[#0E2D5E] dark:text-white">Pricing Calculator Rules</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-[#0E2D5E] dark:text-white">Base Included Rooms</label>
            <input
              type="number"
              value={calc.baseIncludedRooms}
              onChange={(e) => setCalc({ ...calc, baseIncludedRooms: Number(e.target.value) })}
              className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#0E2D5E] dark:text-white">Extra Room Monthly Rate ($)</label>
            <input
              type="number"
              step="0.01"
              value={calc.extraRoomMonthly}
              onChange={(e) => setCalc({ ...calc, extraRoomMonthly: Number(e.target.value) })}
              className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
            />
          </div>
        </div>
        <button type="submit" className="rounded-lg bg-[#F3B639] px-5 py-2.5 text-xs font-bold text-[#0E2D5E]">
          Update Calculator Configuration
        </button>
      </form>
    </div>
  );
}
