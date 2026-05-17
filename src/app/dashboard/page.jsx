"use client";

import React, { useMemo } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { SalesChart } from "@/features/dashboard/components/sales-chart";
import { useOrderStore } from "@/store/useOrderStore";
import { useProductStore } from "@/store/useProductStore";
import { useEmployeeStore } from "@/store/useEmployeeStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { 
  TrendingUp, 
  ShoppingCart, 
  Users, 
  Package, 
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  Clock,
  History,
  Store,
  DollarSign
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function DashboardPage() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const { orders } = useOrderStore();
  const { products } = useProductStore();
  const { employees } = useEmployeeStore();
  const { settings } = useSettingsStore();

  const currencySymbol = settings?.currency || "$";

  // Calculate live statistics
  const completedOrders = useMemo(() => orders.filter(o => o.status === "COMPLETED"), [orders]);
  
  const totalRevenue = useMemo(() => 
    completedOrders.reduce((acc, o) => acc + Number(o.total), 0),
    [completedOrders]
  );
  
  const totalOrders = orders.length;
  
  const lowStockCount = useMemo(() => 
    products.filter(p => p.stockQuantity <= 10).length,
    [products]
  );
  
  const totalStaff = employees.length;

  const averageTicket = useMemo(() => 
    completedOrders.length > 0 ? (totalRevenue / completedOrders.length).toFixed(2) : "0.00",
    [completedOrders, totalRevenue]
  );

  // Group last 7 days of sales for chart
  const weeklySalesData = useMemo(() => {
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    // Initialize past 7 days starting from today
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayName = daysOfWeek[d.getDay()];
      chartData.push({
        name: dayName,
        sales: 0,
        dateString: d.toDateString()
      });
    }

    // Accumulate sales matching date strings
    completedOrders.forEach(order => {
      const orderDate = new Date(order.createdAt).toDateString();
      const match = chartData.find(c => c.dateString === orderDate);
      if (match) {
        match.sales += Number(order.total);
      }
    });

    // Format for Recharts (remove dateString, ensure sales are rounded)
    return chartData.map(item => ({
      name: item.name,
      sales: Math.round(item.sales * 100) / 100
    }));
  }, [completedOrders]);

  // Low stock products warning
  const lowStockItems = useMemo(() => 
    products.filter(p => p.stockQuantity <= 10).slice(0, 3),
    [products]
  );

  // Recent transactions list
  const recentOrders = useMemo(() => 
    orders.slice(0, 5),
    [orders]
  );

  if (!mounted) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Top Header Card */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Welcome back, <span className="text-amber-500">Admin</span>!
            </h1>
            <p className="text-slate-500">Here's what's happening at {settings?.storeName || "BakeryPOS"} today.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Link
              href="/pos"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 font-bold text-white shadow-lg shadow-amber-200 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-95 text-xs"
            >
              Open POS Billing
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Today's Revenue"
            value={`${currencySymbol}${totalRevenue.toFixed(2)}`}
            change="+14.2%"
            isPositive={true}
            icon={TrendingUp}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
          />
          <StatCard
            title="Total Invoices"
            value={String(totalOrders)}
            change="+8.4%"
            isPositive={true}
            icon={ShoppingCart}
            iconColor="text-blue-600"
            iconBg="bg-blue-50"
          />
          <StatCard
            title="Avg Purchase size"
            value={`${currencySymbol}${averageTicket}`}
            change="-2.1%"
            isPositive={false}
            icon={DollarSign}
            iconColor="text-indigo-600"
            iconBg="bg-indigo-50"
          />
          <StatCard
            title="Staff Operators"
            value={String(totalStaff)}
            change="Active"
            isPositive={true}
            icon={Users}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
          />
        </div>

        {/* Live Warning Low Stock Widget */}
        {lowStockCount > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-amber-100 p-2.5 text-amber-800">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h4 className="font-extrabold text-amber-950">Low stock ingredients alert!</h4>
                <p className="text-xs text-amber-700 mt-0.5">
                  {lowStockCount} items have fallen below safety inventory limits. Process a stock restock to prevent cashier order issues.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link 
                href="/inventory" 
                className="rounded-xl bg-amber-500 text-white font-bold px-4 py-2.5 text-xs hover:bg-amber-600 shadow-md shadow-amber-100 transition-colors shrink-0"
              >
                Go to Restock
              </Link>
            </div>
          </div>
        )}

        {/* Charts & Audits Double Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Sales Chart */}
          <div className="lg:col-span-2 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col justify-between h-96">
            <div className="flex items-center justify-between pb-4 border-b border-slate-50 mb-4 shrink-0">
              <div>
                <h3 className="text-base font-black text-slate-900">Weekly Revenue Flow</h3>
                <p className="text-[10px] text-slate-400">Chronological net earnings logs by weekday.</p>
              </div>
              <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">Live</span>
            </div>
            <div className="flex-1 w-full min-h-0">
              <SalesChart data={weeklySalesData} />
            </div>
          </div>

          {/* Quick Stock Status */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col h-96">
            <div className="pb-4 border-b border-slate-50 mb-4 shrink-0">
              <h3 className="text-base font-black text-slate-900">Stock Capacity Alert</h3>
              <p className="text-[10px] text-slate-400">Critical ingredients and products remaining.</p>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
              {products.slice(0, 5).map((product) => {
                const stock = product.stockQuantity || 0;
                const percentage = Math.min(100, (stock / 100) * 100);
                return (
                  <div key={product.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800 flex items-center gap-1.5">
                        <span className="text-lg">{product.image}</span> {product.name}
                      </span>
                      <span className={cn(
                        stock <= 0 ? "text-rose-600 font-extrabold" :
                        stock <= 10 ? "text-amber-600 font-extrabold" : "text-slate-500"
                      )}>
                        {stock} units left
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-50 overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-300",
                          stock <= 0 ? "bg-rose-500 w-0" :
                          stock <= 10 ? "bg-amber-500" : "bg-emerald-500"
                        )}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            
            <Link 
              href="/inventory"
              className="mt-4 flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 font-bold text-white hover:bg-slate-800 transition-all text-xs shrink-0"
            >
              Manage Stock Inventory
            </Link>
          </div>
        </div>

        {/* Recent Checkout Orders List */}
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-50 mb-4 shrink-0">
            <div>
              <h3 className="text-base font-black text-slate-900">Recent Customer Tickets</h3>
              <p className="text-[10px] text-slate-400">Transactions processed in the last hours.</p>
            </div>
            <Link 
              href="/orders"
              className="text-xs font-bold text-amber-600 hover:text-amber-500 flex items-center gap-1"
            >
              See Ledger History <ArrowRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 bg-slate-50/50">
                  <th className="px-4 py-3">Receipt ID</th>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Cashier</th>
                  <th className="px-4 py-3 text-center">Items count</th>
                  <th className="px-4 py-3 text-right">Net Price</th>
                  <th className="px-4 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-4 py-8 text-center text-slate-400 font-medium">
                      No order checkout tickets logged.
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3 font-bold text-slate-900">#{order.id}</td>
                      <td className="px-4 py-3 text-slate-500 font-semibold">
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-700">{order.cashierName}</td>
                      <td className="px-4 py-3 text-center font-bold text-slate-800">
                        {order.items.reduce((acc, i) => acc + i.quantity, 0)} items
                      </td>
                      <td className="px-4 py-3 text-right font-black text-slate-950">
                        {currencySymbol}{Number(order.total).toFixed(2)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-center">
                          <span className={cn(
                            "rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider",
                            order.status === "COMPLETED" 
                              ? "bg-emerald-50 text-emerald-700" 
                              : "bg-rose-50 text-rose-700"
                          )}>
                            {order.status}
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
      </div>
    </DashboardLayout>
  );
}

function StatCard({ title, value, change, isPositive, icon: Icon, iconColor, iconBg }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={cn("rounded-xl p-3", iconBg, iconColor)}>
          <Icon size={24} />
        </div>
        <span className={cn(
          "rounded-full px-2 py-0.5 text-[10px] font-bold border",
          isPositive 
            ? "bg-emerald-50 border-emerald-100 text-emerald-700" 
            : "bg-rose-50 border-rose-100 text-rose-700"
        )}>
          {change}
        </span>
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-black text-slate-900">{value}</h3>
        <p className="mt-1 text-xs text-slate-500 font-semibold">{title}</p>
      </div>
    </div>
  );
}
