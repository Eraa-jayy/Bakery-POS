"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useProductStore } from "@/store/useProductStore";
import { useCartStore } from "@/store/useCartStore";
import { useOrderStore } from "@/store/useOrderStore";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { 
  ShoppingCart, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  CheckCircle,
  CreditCard, 
  Banknote,
  Percent,
  X,
  FileText,
  Printer
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function POSPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { products, categories } = useProductStore();
  const { items, addItem, removeItem, updateQuantity, clearCart, getTotal, getItemCount } = useCartStore();
  const { addOrder } = useOrderStore();
  const { addLog } = useInventoryStore();
  const { settings } = useSettingsStore();

  const currencySymbol = settings?.currency || "$";
  const taxRate = settings?.taxRate ?? 10;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);

  // Active products only for POS
  const activeProducts = products.filter(p => p.isAvailable);

  const filteredProducts = activeProducts.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (!mounted) {
    return null;
  }

  // Subtotal & taxes calculation
  const subtotal = getTotal();
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (items.length === 0) return;

    // Check stock levels first
    for (const item of items) {
      const product = products.find(p => p.id === item.id);
      if (product && product.stockQuantity < item.quantity) {
        alert(`Insufficient stock for ${item.name}! Only ${product.stockQuantity} remaining.`);
        return;
      }
    }

    // Place the order
    const orderData = {
      userId: "admin",
      cashierName: "Admin User",
      items: items.map(item => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity
      })),
      subtotal,
      tax,
      total,
      paymentMethod,
    };

    const newOrder = addOrder(orderData);

    // Deduct stock and write to Inventory Logs
    items.forEach(item => {
      addLog(
        item.id,
        item.name,
        -item.quantity, // Negative quantity to decrement
        "SALE",
        `POS Order Checkout #${newOrder.id}`
      );
    });

    setLastPlacedOrder(newOrder);
    setIsSuccessModalOpen(true);
    clearCart();
  };

  const handlePrint = () => {
    alert("Sending receipt to receipt printer...");
  };

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 h-[calc(100vh-140px)] animate-fade-in">
        {/* Left Side: Product catalog */}
        <div className="lg:col-span-2 flex flex-col h-full space-y-6 overflow-hidden">
          {/* Header search and filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between shrink-0">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <ShoppingCart className="text-amber-500" /> POS Billing Screen
              </h1>
              <p className="text-xs text-slate-400">Search products, click cards, and register transactions.</p>
            </div>
            
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Quick search products..."
                className="w-full rounded-xl border-slate-200 bg-white py-2 pl-9 pr-3 text-xs shadow-sm focus:border-amber-500 focus:ring-amber-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Categories Tabs */}
          <div className="flex space-x-1.5 overflow-x-auto pb-2 shrink-0 border-b border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-lg px-4 py-2 text-xs font-bold transition-all whitespace-nowrap",
                  selectedCategory === cat
                    ? "bg-amber-500 text-white shadow-md shadow-amber-100"
                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products grid */}
          <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <p className="text-slate-400 font-bold">No active products match current search.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => {
                  const isOutOfStock = (product.stockQuantity || 0) <= 0;
                  return (
                    <button
                      key={product.id}
                      disabled={isOutOfStock}
                      onClick={() => addItem(product)}
                      className={cn(
                        "group relative rounded-xl border text-left p-4 bg-white transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between h-40",
                        isOutOfStock 
                          ? "border-slate-100 opacity-60 cursor-not-allowed" 
                          : "border-slate-100 hover:border-amber-400 hover:shadow-md"
                      )}
                    >
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-2xl transition-transform group-hover:scale-110 duration-200">
                            {product.image || "🥐"}
                          </span>
                          <span className={cn(
                            "rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide",
                            isOutOfStock ? "bg-rose-50 text-rose-600" :
                            product.stockQuantity <= 10 ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                          )}>
                            {isOutOfStock ? "Sold Out" : `${product.stockQuantity} left`}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-slate-900 text-sm truncate max-w-[130px]">{product.name}</h4>
                        <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{product.description || "Fresh baked."}</p>
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-slate-50 pt-2 shrink-0">
                        <span className="text-sm font-black text-amber-600">
                          {currencySymbol}{Number(product.price).toFixed(2)}
                        </span>
                        {!isOutOfStock && (
                          <span className="rounded-lg bg-amber-50 p-1 text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-200">
                            <Plus size={14} />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Cart Summary checkout */}
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-md flex flex-col h-full overflow-hidden lg:col-span-1">
          {/* Cart Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-50 shrink-0">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              Current Queue <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700 font-extrabold">{getItemCount()} items</span>
            </h3>
            {items.length > 0 && (
              <button 
                onClick={clearCart}
                className="text-xs font-bold text-slate-400 hover:text-rose-600 transition-colors flex items-center gap-1"
              >
                <Trash2 size={14} /> Clear all
              </button>
            )}
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 scrollbar-thin">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 font-semibold gap-3 text-center">
                <ShoppingCart size={36} className="text-slate-300 animate-bounce" />
                <p className="text-sm">Click catalog items to add them to invoice billing cart.</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-slate-800 text-sm bg-slate-50/50 rounded-xl p-3 border border-slate-100/50">
                  <div className="flex-1 overflow-hidden pr-2">
                    <span className="text-lg mr-2 shrink-0">{item.image}</span>
                    <h5 className="font-extrabold text-slate-900 truncate inline">{item.name}</h5>
                    <p className="text-xs text-amber-600 font-semibold mt-0.5">
                      {currencySymbol}{item.price.toFixed(2)} / unit
                    </p>
                  </div>
                  
                  {/* Quantity adjustments */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center bg-white rounded-lg border border-slate-200">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:text-amber-500 text-slate-400"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2 text-xs font-extrabold text-slate-950">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:text-amber-500 text-slate-400"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pricing calculations footer */}
          <div className="border-t border-slate-50 pt-4 shrink-0 space-y-3">
            <div className="flex justify-between text-xs text-slate-500 font-bold">
              <span>Subtotal</span>
              <span>{currencySymbol}{subtotal.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between text-xs text-slate-500 font-bold">
              <span className="flex items-center gap-1">Sales Tax ({taxRate}%)</span>
              <span>{currencySymbol}{tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-base font-black text-slate-900 border-t border-slate-50 pt-3">
              <span>Net Total</span>
              <span className="text-lg text-amber-600">{currencySymbol}{total.toFixed(2)}</span>
            </div>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setPaymentMethod("CASH")}
                className={cn(
                  "flex h-11 items-center justify-center gap-2 rounded-xl text-xs font-bold border transition-all",
                  paymentMethod === "CASH"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm"
                    : "bg-white border-slate-100 text-slate-500"
                )}
              >
                <Banknote size={16} /> Cash settlement
              </button>
              <button
                onClick={() => setPaymentMethod("CARD")}
                className={cn(
                  "flex h-11 items-center justify-center gap-2 rounded-xl text-xs font-bold border transition-all",
                  paymentMethod === "CARD"
                    ? "bg-blue-50 border-blue-200 text-blue-700 shadow-sm"
                    : "bg-white border-slate-100 text-slate-500"
                )}
              >
                <CreditCard size={16} /> Card settlement
              </button>
            </div>

            {/* Checkout action button */}
            <button
              disabled={items.length === 0}
              onClick={handleCheckout}
              className={cn(
                "w-full h-12 rounded-xl font-bold text-white shadow-lg transition-all active:scale-[0.98] text-xs flex items-center justify-center gap-2",
                items.length === 0
                  ? "bg-slate-300 shadow-none cursor-not-allowed"
                  : "bg-amber-500 shadow-amber-100 hover:bg-amber-600"
              )}
            >
              <CheckCircle size={16} /> Place Order & Pay ({currencySymbol}{total.toFixed(2)})
            </button>
          </div>
        </div>
      </div>

      {/* Success checkout & receipt modal */}
      {isSuccessModalOpen && lastPlacedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 relative animate-scale-up text-center">
            {/* Success Badge */}
            <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-600 flex items-center justify-center rounded-full mb-4 shadow-lg shadow-emerald-50/50">
              <CheckCircle size={36} className="animate-pulse" />
            </div>

            <h3 className="text-xl font-black text-slate-900">Transaction Complete!</h3>
            <p className="text-xs text-slate-400 mt-1">Receipt Ticket #{lastPlacedOrder.id} generated.</p>

            {/* Digital receipt box */}
            <div className="my-5 border border-slate-100 bg-slate-50 rounded-2xl p-4 text-xs text-left space-y-3.5 max-h-[220px] overflow-y-auto">
              <div className="text-center border-b border-dashed border-slate-200 pb-3">
                <span className="font-black text-slate-900 text-sm">{settings?.storeName || "BakeryPOS Systems"}</span>
                <p className="text-[10px] text-slate-400 mt-0.5">{settings?.address}</p>
              </div>

              {/* Items mapping */}
              <div className="space-y-2">
                {lastPlacedOrder.items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.name} (x{item.quantity})</span>
                    <span className="font-extrabold text-slate-900">
                      {currencySymbol}{(item.quantity * Number(item.price)).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Math splits */}
              <div className="border-t border-dashed border-slate-200 pt-3 space-y-1.5 font-semibold text-slate-500">
                <div className="flex justify-between text-[10px]">
                  <span>Subtotal</span>
                  <span>{currencySymbol}{Number(lastPlacedOrder.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span>Taxes ({taxRate}%)</span>
                  <span>{currencySymbol}{Number(lastPlacedOrder.tax).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-900 font-black border-t border-slate-100 pt-2">
                  <span>Grand Net</span>
                  <span>{currencySymbol}{Number(lastPlacedOrder.total).toFixed(2)}</span>
                </div>
              </div>

              <div className="text-center text-[10px] text-slate-400 font-bold border-t border-slate-100 pt-3">
                Thank you for your business!
              </div>
            </div>

            {/* Print and Close Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="flex-1 flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 font-bold text-white shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all text-xs"
              >
                <Printer size={16} />
                Print Receipt
              </button>
              <button
                onClick={() => setIsSuccessModalOpen(false)}
                className="flex-1 h-11 rounded-xl border border-slate-200 bg-white font-bold text-slate-600 hover:bg-slate-50 transition-all text-xs"
              >
                Start New Order
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
