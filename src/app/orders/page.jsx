"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useOrderStore } from "@/store/useOrderStore";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { 
  History, 
  Search, 
  CreditCard, 
  Banknote, 
  CheckCircle2, 
  XCircle2, 
  Clock, 
  FileText,
  Printer,
  RotateCcw,
  X,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function OrdersPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { orders, updateOrderStatus } = useOrderStore();
  const { addLog } = useInventoryStore();
  const { settings } = useSettingsStore();
  
  const currencySymbol = settings?.currency || "$";
  const taxRate = settings?.taxRate ?? 10;
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  if (!mounted) {
    return null;
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.includes(searchQuery) || 
                          order.cashierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesMethod = selectedMethod === "All" || order.paymentMethod === selectedMethod;
    const matchesStatus = selectedStatus === "All" || order.status === selectedStatus;
    
    return matchesSearch && matchesMethod && matchesStatus;
  });

  // Calculate order statistics
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === "COMPLETED");
  const totalRevenue = completedOrders.reduce((acc, o) => acc + Number(o.total), 0);
  const averageTicket = completedOrders.length > 0 ? (totalRevenue / completedOrders.length).toFixed(2) : "0.00";
  const cashCount = completedOrders.filter(o => o.paymentMethod === "CASH").length;
  const cardCount = completedOrders.filter(o => o.paymentMethod === "CARD").length;

  const handleOpenReceipt = (order) => {
    setSelectedOrder(order);
  };

  const handleRefund = (order) => {
    if (confirm(`Are you sure you want to cancel and refund Order #${order.id}? All items will be restocked.`)) {
      updateOrderStatus(order.id, "CANCELLED");
      
      // Restock items in inventory logs
      order.items.forEach(item => {
        addLog(
          item.id,
          item.name,
          item.quantity, // Positive quantity adds stock back
          "ADJUSTMENT",
          `Restock due to order cancellation #${order.id}`
        );
      });
      
      // Update selected order modal view
      setSelectedOrder({ ...order, status: "CANCELLED" });
    }
  };

  const handlePrint = () => {
    alert("Sending digital receipt to the system printer...");
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header Section */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Order Ledger</h1>
          <p className="text-slate-500">Track cashier transactions, examine subtotal tax splits, and process refunds.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <History size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Transactions</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{totalOrders}</h3>
              <p className="mt-1 text-sm text-slate-500">Total processed tickets</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <TrendingUp size={24} className="text-emerald-600" />
              </div>
              <span className="text-xs font-semibold text-slate-400">Total Net</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{currencySymbol}{totalRevenue.toFixed(2)}</h3>
              <p className="mt-1 text-sm text-slate-500">Accumulated gross sales</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <FileText size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Average</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{currencySymbol}{averageTicket}</h3>
              <p className="mt-1 text-sm text-slate-500">Average billing ticket size</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-slate-500">
                <Banknote size={18} className="text-amber-500" />
                <span className="text-xs font-extrabold">{cashCount}</span>
                <span className="text-[10px] text-slate-300">|</span>
                <CreditCard size={18} className="text-blue-500" />
                <span className="text-xs font-extrabold">{cardCount}</span>
              </div>
              <span className="text-xs font-semibold text-slate-400">Splits</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">Cash/Card</h3>
              <p className="mt-1 text-sm text-slate-500">Payment type distribution</p>
            </div>
          </div>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {/* Payment Method Filters */}
            <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              {["All", "CASH", "CARD"].map((method) => (
                <button
                  key={method}
                  onClick={() => setSelectedMethod(method)}
                  className={cn(
                    "rounded-lg px-4 py-1.5 text-xs font-bold transition-all",
                    selectedMethod === method
                      ? "bg-white text-slate-950 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  )}
                >
                  {method}
                </button>
              ))}
            </div>

            {/* Status Filters */}
            <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              {["All", "COMPLETED", "CANCELLED"].map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={cn(
                    "rounded-lg px-4 py-1.5 text-xs font-bold transition-all",
                    selectedStatus === status
                      ? "bg-white text-slate-950 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search ID, Cashier or Item name..."
              className="w-full rounded-xl border-slate-200 bg-white py-3 pl-11 pr-4 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Ledger Table */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  <th className="px-6 py-4">Receipt ID</th>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4">Processed By</th>
                  <th className="px-6 py-4 text-center">Method</th>
                  <th className="px-6 py-4 text-center">Items Count</th>
                  <th className="px-6 py-4 text-right">Total Net</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-slate-400 font-medium">
                      No customer billing tickets matching criteria found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr 
                      key={order.id} 
                      onClick={() => handleOpenReceipt(order)}
                      className="hover:bg-slate-50/50 cursor-pointer transition-colors group"
                    >
                      <td className="px-6 py-4 font-bold text-slate-900 group-hover:text-amber-500 transition-colors">
                        #{order.id}
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs font-semibold whitespace-nowrap">
                        {new Date(order.createdAt).toLocaleString(undefined, { 
                          month: 'short', 
                          day: 'numeric', 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-700 whitespace-nowrap">
                        {order.cashierName || "Cashier User"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center items-center gap-1.5 text-slate-600 font-medium">
                          {order.paymentMethod === "CASH" ? (
                            <>
                              <Banknote size={16} className="text-emerald-500" /> Cash
                            </>
                          ) : (
                            <>
                              <CreditCard size={16} className="text-blue-500" /> Card
                            </>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-slate-800">
                        {order.items.reduce((acc, item) => acc + item.quantity, 0)} items
                      </td>
                      <td className="px-6 py-4 text-right font-black text-slate-950 whitespace-nowrap">
                        {currencySymbol}{Number(order.total).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          <span className={cn(
                            "rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 border",
                            order.status === "COMPLETED" 
                              ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                              : "bg-rose-50 text-rose-700 border-rose-100"
                          )}>
                            {order.status === "COMPLETED" ? (
                              <>
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Completed
                              </>
                            ) : (
                              <>
                                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> Cancelled
                              </>
                            )}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Digital Receipt Overlay Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 relative animate-scale-up overflow-hidden">
              {/* Close Button */}
              <button 
                onClick={() => setSelectedOrder(null)}
                className="absolute top-6 right-6 rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="text-center pb-6 border-b border-dashed border-slate-100">
                <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Bakery Receipt</span>
                <h3 className="text-2xl font-black text-slate-950 mt-1">{settings?.storeName || "BakeryPOS Systems"}</h3>
                <p className="text-slate-500 text-[10px] max-w-[250px] mx-auto mt-1 leading-normal">{settings?.address}</p>
                <p className="text-slate-400 text-[10px] mt-0.5">{settings?.phone}</p>
              </div>

              {/* Receipt Details */}
              <div className="py-5 space-y-3.5 border-b border-dashed border-slate-100 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-bold">Transaction Ticket ID:</span>
                  <span className="text-slate-950 font-black">#{selectedOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-bold">Date & Time:</span>
                  <span className="text-slate-950 font-black">
                    {new Date(selectedOrder.createdAt).toLocaleString(undefined, { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric',
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-bold">Cashier Profile:</span>
                  <span className="text-slate-950 font-black">{selectedOrder.cashierName || "John Cashier"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-bold">Payment Method:</span>
                  <span className="text-slate-950 font-black flex items-center gap-1">
                    {selectedOrder.paymentMethod === "CASH" ? (
                      <>
                        <Banknote size={14} className="text-emerald-500 animate-pulse" /> Cash Payment
                      </>
                    ) : (
                      <>
                        <CreditCard size={14} className="text-blue-500 animate-pulse" /> Card Payment
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Receipt Items */}
              <div className="py-5 border-b border-dashed border-slate-100 max-h-[160px] overflow-y-auto pr-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-3">Cart Items</span>
                <div className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs items-center">
                      <div className="flex-1">
                        <p className="font-extrabold text-slate-950">{item.name}</p>
                        <p className="text-[10px] text-slate-400">{item.quantity} units &times; {currencySymbol}{Number(item.price).toFixed(2)}</p>
                      </div>
                      <span className="font-black text-slate-900 text-right">
                        {currencySymbol}{(item.quantity * Number(item.price)).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total calculations */}
              <div className="py-5 border-b border-dashed border-slate-100 text-xs space-y-2 text-slate-600 font-semibold">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{currencySymbol}{Number(selectedOrder.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax ({taxRate}%)</span>
                  <span>{currencySymbol}{Number(selectedOrder.tax).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-950 pt-2 border-t border-slate-50">
                  <span>Grand Total</span>
                  <span>{currencySymbol}{Number(selectedOrder.total).toFixed(2)}</span>
                </div>
              </div>

              {/* Cancel / Refund Warnings */}
              {selectedOrder.status === "CANCELLED" && (
                <div className="my-5 rounded-xl border border-rose-200 bg-rose-50/50 p-4 text-center text-xs font-bold text-rose-700">
                  VOID TRANSACTION: This billing ticket has been refunded and stocks restored to shelves.
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-6">
                <button
                  onClick={handlePrint}
                  className="flex-1 flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 font-bold text-white shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all text-xs"
                >
                  <Printer size={16} />
                  Print Receipt
                </button>
                {selectedOrder.status === "COMPLETED" && (
                  <button
                    onClick={() => handleRefund(selectedOrder)}
                    className="flex-1 flex h-12 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 font-bold text-rose-600 hover:bg-rose-50 transition-all text-xs"
                  >
                    <RotateCcw size={16} />
                    Refund Order
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
