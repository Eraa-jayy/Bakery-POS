"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useProductStore } from "@/store/useProductStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { 
  Package, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  DollarSign, 
  AlertTriangle,
  ArrowRight,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { products, categories, addProduct, updateProduct, deleteProduct, toggleAvailability } = useProductStore();
  const { settings } = useSettingsStore();
  const currencySymbol = settings?.currency || "$";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Bakery Items",
    stockQuantity: "",
    description: "",
    image: "🥐",
    isAvailable: true
  });

  if (!mounted) {
    return null;
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Stats calculations
  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.isAvailable).length;
  const outOfStock = products.filter(p => p.stockQuantity <= 0).length;
  const averagePrice = products.length > 0 
    ? (products.reduce((acc, p) => acc + Number(p.price), 0) / products.length).toFixed(2)
    : "0.00";

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      price: "",
      category: "Bakery Items",
      stockQuantity: "",
      description: "",
      image: "🥐",
      isAvailable: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: String(product.price),
      category: product.category,
      stockQuantity: String(product.stockQuantity || 0),
      description: product.description || "",
      image: product.image || "🥐",
      isAvailable: product.isAvailable
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const data = {
      ...formData,
      price: Number(formData.price),
      stockQuantity: Number(formData.stockQuantity || 0)
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  const emojiOptions = ["🍞", "🥖", "🥐", "🎂", "🍰", "🥧", "🧁", "🍪", "🍩", "☕", "🥤", "🥪", "🥗", "🍎"];

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Products Catalog</h1>
            <p className="text-slate-500">Manage your artisanal bakery products, pricing, and stock levels.</p>
          </div>
          <button 
            onClick={handleOpenAddModal}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 font-bold text-white shadow-lg shadow-amber-200 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-95"
          >
            <Plus size={20} />
            Add Product
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Package size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Total</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{totalProducts}</h3>
              <p className="mt-1 text-sm text-slate-500">Registered items</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <CheckCircle size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Active</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{activeProducts}</h3>
              <p className="mt-1 text-sm text-slate-500">Salable in POS</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
                <AlertTriangle size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Alerts</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{outOfStock}</h3>
              <p className="mt-1 text-sm text-slate-500">Out of stock items</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <DollarSign size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Average</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{currencySymbol}{averagePrice}</h3>
              <p className="mt-1 text-sm text-slate-500">Price per product</p>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Categories */}
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition-all",
                  selectedCategory === category
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-200"
                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, description..."
              className="w-full rounded-xl border-slate-200 bg-white py-3 pl-11 pr-4 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Product Catalog Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white py-16 text-center">
            <div className="rounded-full bg-slate-50 p-6 text-slate-400 mb-4">
              <Package size={48} />
            </div>
            <h3 className="text-lg font-bold text-slate-950">No products found</h3>
            <p className="mt-1 max-w-sm text-slate-500">We couldn't find any products matching your search criteria. Try modifying your filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className={cn(
                  "group relative flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md",
                  !product.isAvailable ? "border-slate-100 opacity-70" : "border-slate-100"
                )}
              >
                <div>
                  {/* Category and Availability Badges */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                      {product.category}
                    </span>
                    <button
                      onClick={() => toggleAvailability(product.id)}
                      className={cn(
                        "flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm transition-colors",
                        product.isAvailable
                          ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "bg-rose-50 text-rose-700 hover:bg-rose-100"
                      )}
                    >
                      {product.isAvailable ? (
                        <>
                          <CheckCircle size={12} /> Active
                        </>
                      ) : (
                        <>
                          <XCircle size={12} /> Suspended
                        </>
                      )}
                    </button>
                  </div>

                  {/* Product Emoji & Name */}
                  <div className="mb-4 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-3xl shadow-inner transition-transform group-hover:scale-110">
                      {product.image || "🥐"}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-950 truncate max-w-[150px]">{product.name}</h3>
                      <p className="text-lg font-black text-amber-600 mt-0.5">
                        {currencySymbol}{Number(product.price).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-500 line-clamp-2 h-10 mb-4">
                    {product.description || "No description provided."}
                  </p>
                </div>

                {/* Stock Level Indicator */}
                <div className="border-t border-slate-50 pt-4 mt-auto">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
                    <span>Stock Level</span>
                    <span className={cn(
                      product.stockQuantity <= 0 ? "text-rose-600 font-extrabold" :
                      product.stockQuantity <= 10 ? "text-amber-600" : "text-slate-500"
                    )}>
                      {product.stockQuantity} remaining
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-300",
                        product.stockQuantity <= 0 ? "bg-rose-500 w-0" :
                        product.stockQuantity <= 10 ? "bg-amber-500" : "bg-emerald-500"
                      )} 
                      style={{ width: `${Math.min(100, (product.stockQuantity / 100) * 100)}%` }}
                    />
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center justify-end gap-3 mt-4">
                    <button
                      onClick={() => handleOpenEditModal(product)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
                      title="Edit Product"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create/Edit Pop-up Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl border border-slate-100 relative animate-scale-up">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
              >
                <X size={20} />
              </button>

              <h2 className="text-2xl font-black text-slate-900 mb-6">
                {editingProduct ? "Modify Product Details" : "Create New Product"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Product Name</label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                    placeholder="e.g. Cinnamon Roll"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Price ({currencySymbol})</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      min="0"
                      className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                      placeholder="3.50"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Stock Quantity</label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                      placeholder="50"
                      value={formData.stockQuantity}
                      onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Category</label>
                    <select
                      className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      {categories.filter(c => c !== "All").map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Catalog Icon</label>
                    <select
                      className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    >
                      {emojiOptions.map(emoji => (
                        <option key={emoji} value={emoji}>{emoji} Icon</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Description</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-xl border-slate-200 text-sm focus:border-amber-500 focus:ring-amber-500"
                    placeholder="Describe ingredients, tastes, or allergens..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="isAvailable"
                    className="rounded text-amber-500 focus:ring-amber-500 border-slate-300"
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  />
                  <label htmlFor="isAvailable" className="text-sm font-semibold text-slate-700">Make this product active immediately</label>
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
                    className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-100 hover:bg-amber-600 transition-colors"
                  >
                    {editingProduct ? "Save Changes" : "Create Product"}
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
