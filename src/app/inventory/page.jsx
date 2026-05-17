"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useProductStore } from "@/store/useProductStore";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { 
  ClipboardList, 
  Plus, 
  Minus, 
  TrendingUp, 
  Trash2, 
  AlertTriangle,
  RefreshCw,
  Search,
  ChevronDown,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function InventoryPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { products } = useProductStore();
  const { logs, addLog, clearLogs } = useInventoryStore();
  const { settings } = useSettingsStore();
  const currencySymbol = settings?.currency || "$";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState("RESTOCK"); // RESTOCK or WASTE

  // Form states
  const [formData, setFormData] = useState({
    productId: products[0]?.id || "",
    quantity: "",
    notes: ""
  });

  if (!mounted) {
    return null;
  }

  const filteredLogs = logs.filter((log) => {
    const matchesType = selectedType === "All" || log.type === selectedType;
    const matchesSearch = log.productName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (log.notes && log.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const lowStockItems = products.filter(p => p.stockQuantity <= 10);
  const totalStockCount = products.reduce((acc, p) => acc + (p.stockQuantity || 0), 0);
  const wasteCount = logs.filter(l => l.type === "WASTE").length;
  const restockCount = logs.filter(l => l.type === "RESTOCK").length;

  const handleOpenModal = (type) => {
    setModalType(type);
    setFormData({
      productId: products[0]?.id || "",
      quantity: "",
      notes: ""
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.productId || !formData.quantity) return;

    const targetProduct = products.find(p => p.id === formData.productId);
    if (!targetProduct) return;

    const quantitySign = modalType === "RESTOCK" ? 1 : -1;
    const adjustedQty = Number(formData.quantity) * quantitySign;

    addLog(
      formData.productId,
      targetProduct.name,
      adjustedQty,
      modalType,
      formData.notes
    );

    setIsModalOpen(false);
  };

  const getBadgeClass = (type) => {
    switch (type) {
      case "RESTOCK": return "bg-emerald-50 text-emerald-700 border border-emerald-100";
      case "SALE": return "bg-slate-100 text-slate-700 border border-slate-200";
      case "WASTE": return "bg-rose-50 text-rose-700 border border-rose-100";
      case "ADJUSTMENT": return "bg-indigo-50 text-indigo-700 border border-indigo-100";
      default: return "bg-slate-50 text-slate-600";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Inventory Logs</h1>
            <p className="text-slate-500">Log stock deliveries, record ingredient wastage, and view historic audits.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => handleOpenModal("RESTOCK")}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-bold text-white shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95 text-sm"
            >
              <Plus size={18} />
              Restock Stock
            </button>
            <button 
              onClick={() => handleOpenModal("WASTE")}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-5 font-bold text-rose-600 hover:bg-rose-50 transition-all active:scale-95 text-sm"
            >
              <Minus size={18} className="text-rose-500" />
              Report Waste
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <ClipboardList size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Total Stock</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{totalStockCount}</h3>
              <p className="mt-1 text-sm text-slate-500">Units currently on shelves</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
                <AlertTriangle size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Critical</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{lowStockItems.length}</h3>
              <p className="mt-1 text-sm text-slate-500">Low stock products (&le;10)</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <TrendingUp size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Restocks</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{restockCount}</h3>
              <p className="mt-1 text-sm text-slate-500">Historic restock events</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
                <Trash2 size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Wastage</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{wasteCount}</h3>
              <p className="mt-1 text-sm text-slate-500">Reported waste events</p>
            </div>
          </div>
        </div>

        {/* Low Stock Warning Panel */}
        {lowStockItems.length > 0 && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between animate-pulse-slow">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-amber-100 p-2.5 text-amber-800 shrink-0">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h4 className="text-base font-bold text-amber-900">Low Stock Alert!</h4>
                <p className="text-sm text-amber-700 mt-0.5">
                  {lowStockItems.length} products have reached critical inventory levels. Restock ingredients or finished goods to maintain smooth checkout queues.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {lowStockItems.map(item => (
                <span key={item.id} className="rounded-lg bg-amber-100 border border-amber-200 px-3 py-1.5 text-xs font-bold text-amber-900">
                  {item.name} ({item.stockQuantity} left)
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Filter and Search Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {["All", "RESTOCK", "SALE", "WASTE", "ADJUSTMENT"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={cn(
                  "whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all",
                  selectedType === type
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-200"
                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
                )}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search audit notes, items..."
              className="w-full rounded-xl border-slate-200 bg-white py-3 pl-11 pr-4 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4">Bakery Product</th>
                  <th className="px-6 py-4 text-center">Action Type</th>
                  <th className="px-6 py-4 text-right">Adjustment</th>
                  <th className="px-6 py-4 max-w-xs">Audit Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-slate-400 font-medium">
                      No matching stock logs recorded yet.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-slate-500 text-xs font-semibold whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString(undefined, { 
                          month: 'short', 
                          day: 'numeric', 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900">
                        {log.productName}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          <span className={cn("rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider", getBadgeClass(log.type))}>
                            {log.type}
                          </span>
                        </div>
                      </td>
                      <td className={cn(
                        "px-6 py-4 text-right font-black whitespace-nowrap",
                        log.quantity > 0 ? "text-emerald-600" : "text-rose-600"
                      )}>
                        {log.quantity > 0 ? `+${log.quantity}` : log.quantity} units
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs max-w-xs truncate" title={log.notes}>
                        {log.notes || "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Adjustment Modal Dialog */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl border border-slate-100 relative animate-scale-up">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
              >
                <X size={20} />
              </button>

              <h2 className="text-2xl font-black text-slate-900 mb-2">
                {modalType === "RESTOCK" ? "Restock Inventory" : "Report Waste"}
              </h2>
              <p className="text-xs text-slate-400 mb-6">
                {modalType === "RESTOCK" 
                  ? "Adjust stock quantities positively when fresh shipments or batches arrive." 
                  : "Deduct expired goods, test batches, or customer returns from system stock."}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Choose Product</label>
                  <select
                    required
                    className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                    value={formData.productId}
                    onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.stockQuantity} left)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Quantity (Units)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                    placeholder="e.g. 24"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Adjust Notes / Reason</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-xl border-slate-200 text-sm focus:border-amber-500 focus:ring-amber-500"
                    placeholder={modalType === "RESTOCK" ? "Fresh morning batch, ingredients shipment..." : "Damaged in kitchen, expired display item..."}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-50">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={cn(
                      "rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg transition-colors",
                      modalType === "RESTOCK" 
                        ? "bg-emerald-600 shadow-emerald-50 hover:bg-emerald-700" 
                        : "bg-rose-600 shadow-rose-50 hover:bg-rose-700"
                    )}
                  >
                    {modalType === "RESTOCK" ? "Commit Restock" : "Commit Waste"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
