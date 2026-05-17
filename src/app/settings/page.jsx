"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useSettingsStore } from "@/store/useSettingsStore";
import { 
  Settings, 
  Store, 
  Percent, 
  Coins, 
  Palette, 
  Save, 
  RotateCcw,
  CheckCircle2,
  Lock
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { settings, updateSettings, resetSettings } = useSettingsStore();
  const [activeTab, setActiveTab] = useState("general"); // general, checkout, appearance
  const [alertMessage, setAlertMessage] = useState(null);

  // Local form states
  const [storeName, setStoreName] = useState(settings?.storeName || "BakeryPOS Systems");
  const [address, setAddress] = useState(settings?.address || "");
  const [phone, setPhone] = useState(settings?.phone || "");
  const [currency, setCurrency] = useState(settings?.currency || "$");
  const [taxRate, setTaxRate] = useState(settings?.taxRate ?? 10);
  const [themeAccent, setThemeAccent] = useState(settings?.themeAccent || "amber");

  if (!mounted) {
    return null;
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      storeName,
      address,
      phone,
      currency,
      taxRate: Number(taxRate),
      themeAccent
    });

    setAlertMessage("Configurations updated successfully! All screens updated in real-time.");
    setTimeout(() => setAlertMessage(null), 4000);
  };

  const handleReset = () => {
    if (confirm("Reset all settings back to default installation values?")) {
      resetSettings();
      const defaults = useSettingsStore.getState().settings;
      setStoreName(defaults.storeName);
      setAddress(defaults.address);
      setPhone(defaults.phone);
      setCurrency(defaults.currency);
      setTaxRate(defaults.taxRate);
      setThemeAccent(defaults.themeAccent);
      
      setAlertMessage("Settings reset to defaults.");
      setTimeout(() => setAlertMessage(null), 4000);
    }
  };

  const currencyOptions = [
    { label: "US Dollar ($)", value: "$" },
    { label: "Sri Lankan Rupee (Rs. )", value: "Rs. " },
    { label: "Euro (€)", value: "€" },
    { label: "British Pound (£)", value: "£" },
    { label: "Indian Rupee (₹)", value: "₹" },
    { label: "Japanese Yen (¥)", value: "¥" }
  ];

  const themeOptions = [
    { name: "Artisanal Amber", value: "amber", bg: "bg-amber-500", text: "text-amber-600 border-amber-200" },
    { name: "Fresh Emerald", value: "emerald", bg: "bg-emerald-500", text: "text-emerald-600 border-emerald-200" },
    { name: "Blueberry Indigo", value: "indigo", bg: "bg-indigo-500", text: "text-indigo-600 border-indigo-200" },
    { name: "Sweet Rose", value: "rose", bg: "bg-rose-500", text: "text-rose-600 border-rose-200" },
    { name: "Velvet Violet", value: "violet", bg: "bg-violet-500", text: "text-violet-600 border-violet-200" }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">System Settings</h1>
            <p className="text-slate-500">Configure receipt headers, checkout tax levels, currencies, and UI color schemes.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleReset}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95 text-xs"
            >
              <RotateCcw size={16} />
              Reset Defaults
            </button>
          </div>
        </div>

        {/* Notifications banner */}
        {alertMessage && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm font-bold text-emerald-800 flex items-center gap-3 animate-pulse-slow">
            <CheckCircle2 size={18} className="text-emerald-600" />
            <span>{alertMessage}</span>
          </div>
        )}

        {/* Main Grid: Tabs and Forms */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 items-start">
          {/* Tab selector */}
          <div className="flex flex-col gap-1 rounded-2xl bg-white border border-slate-100 p-3 shadow-sm lg:col-span-1">
            <button
              onClick={() => setActiveTab("general")}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all text-left",
                activeTab === "general"
                  ? "bg-amber-500 text-white shadow-lg shadow-amber-100"
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <Store size={18} />
              Bakery Details
            </button>
            <button
              onClick={() => setActiveTab("checkout")}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all text-left",
                activeTab === "checkout"
                  ? "bg-amber-500 text-white shadow-lg shadow-amber-100"
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <Coins size={18} />
              POS Checkout
            </button>
            <button
              onClick={() => setActiveTab("appearance")}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all text-left",
                activeTab === "appearance"
                  ? "bg-amber-500 text-white shadow-lg shadow-amber-100"
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <Palette size={18} />
              UI Appearance
            </button>
          </div>

          {/* Form Content */}
          <div className="lg:col-span-3 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
            <form onSubmit={handleSave} className="space-y-6">
              {activeTab === "general" && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-1">Bakery Details</h3>
                    <p className="text-xs text-slate-400">Configure information printed on invoice receipt headers.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Bakery Store Name</label>
                      <input
                        type="text"
                        required
                        className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                        placeholder="e.g. Sweet Crust Bakery"
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Physical Address</label>
                      <textarea
                        required
                        rows={3}
                        className="w-full rounded-xl border-slate-200 text-sm focus:border-amber-500 focus:ring-amber-500"
                        placeholder="100 Baker Street, San Francisco, CA..."
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Business Phone Number</label>
                      <input
                        type="text"
                        required
                        className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "checkout" && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-1">POS Checkout Configs</h3>
                    <p className="text-xs text-slate-400">Adjust billing calculations, currency displays, and local tax rates.</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Billing Currency</label>
                      <select
                        className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                      >
                        {currencyOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Local Sales Tax Rate (%)</label>
                        <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-black text-amber-700 flex items-center gap-0.5">
                          <Percent size={12} /> {taxRate}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="20"
                        step="1"
                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                        value={taxRate}
                        onChange={(e) => setTaxRate(Number(e.target.value))}
                      />
                      <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-1">
                        <span>0% (Tax Free)</span>
                        <span>10% (Default)</span>
                        <span>20% (Max)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "appearance" && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-1">UI Appearance Options</h3>
                    <p className="text-xs text-slate-400">Pick a primary theme accent color for the POS buttons and headers.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {themeOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setThemeAccent(opt.value)}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all hover:bg-slate-50/50",
                          themeAccent === opt.value
                            ? "border-slate-900 bg-white ring-2 ring-slate-950/10"
                            : "border-slate-100 bg-white"
                        )}
                      >
                        <span className={cn("h-5 w-5 rounded-full shrink-0", opt.bg)} />
                        <span className="text-sm font-bold text-slate-900">{opt.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-8 border-t border-slate-50">
                <button
                  type="submit"
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 font-bold text-white shadow-lg shadow-amber-100 hover:bg-amber-600 transition-colors text-sm"
                >
                  <Save size={18} />
                  Save Configurations
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
