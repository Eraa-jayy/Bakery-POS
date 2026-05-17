"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useEmployeeStore } from "@/store/useEmployeeStore";
import { 
  Users, 
  Plus, 
  Search, 
  UserCheck, 
  UserMinus, 
  Mail, 
  Shield, 
  Calendar,
  Edit,
  Trash2,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function EmployeesPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { employees, addEmployee, updateEmployee, toggleEmployeeStatus, deleteEmployee } = useEmployeeStore();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "CASHIER"
  });

  if (!mounted) {
    return null;
  }

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          emp.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "All" || emp.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  // Stats calculations
  const totalStaff = employees.length;
  const activeStaff = employees.filter(e => e.status === "ACTIVE").length;
  const adminStaff = employees.filter(e => e.role === "ADMIN").length;
  const cashierStaff = employees.filter(e => e.role === "CASHIER").length;

  const handleOpenAddModal = () => {
    setEditingEmployee(null);
    setFormData({
      name: "",
      email: "",
      role: "CASHIER"
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (emp) => {
    setEditingEmployee(emp);
    setFormData({
      name: emp.name,
      email: emp.email,
      role: emp.role
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    if (editingEmployee) {
      updateEmployee(editingEmployee.id, formData);
    } else {
      addEmployee(formData);
    }
    
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to remove this employee from the roster?")) {
      deleteEmployee(id);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Staff Roster</h1>
            <p className="text-slate-500">Manage cashier credentials, admin accounts, and suspend login permissions.</p>
          </div>
          <button 
            onClick={handleOpenAddModal}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 font-bold text-white shadow-lg shadow-amber-200 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-95"
          >
            <Plus size={20} />
            Add Staff Member
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Users size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Total</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{totalStaff}</h3>
              <p className="mt-1 text-sm text-slate-500">Registered employees</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <UserCheck size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Active</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{activeStaff}</h3>
              <p className="mt-1 text-sm text-slate-500">Staff active today</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Shield size={24} />
              </div>
              <span className="text-xs font-semibold text-slate-400">Admins</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{adminStaff}</h3>
              <p className="mt-1 text-sm text-slate-500">System administrators</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Users size={24} className="text-blue-600" />
              </div>
              <span className="text-xs font-semibold text-slate-400">Cashiers</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black text-slate-900">{cashierStaff}</h3>
              <p className="mt-1 text-sm text-slate-500">POS checkout operators</p>
            </div>
          </div>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {["All", "ADMIN", "CASHIER"].map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={cn(
                  "whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition-all",
                  selectedRole === role
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-200"
                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
                )}
              >
                {role}s
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email..."
              className="w-full rounded-xl border-slate-200 bg-white py-3 pl-11 pr-4 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Roster Cards Grid */}
        {filteredEmployees.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white py-16 text-center">
            <div className="rounded-full bg-slate-50 p-6 text-slate-400 mb-4">
              <Users size={48} />
            </div>
            <h3 className="text-lg font-bold text-slate-950">No staff members found</h3>
            <p className="mt-1 max-w-sm text-slate-500">We couldn't find any employees matching your search criteria. Try modifying your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEmployees.map((emp) => (
              <div 
                key={emp.id}
                className={cn(
                  "rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-md relative overflow-hidden flex flex-col justify-between",
                  emp.status === "INACTIVE" ? "border-slate-100 opacity-60" : "border-slate-100"
                )}
              >
                <div>
                  {/* Status Badge */}
                  <div className="flex justify-between items-center mb-5">
                    <span className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 border",
                      emp.status === "ACTIVE" 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                        : "bg-rose-50 text-rose-700 border-rose-100"
                    )}>
                      <span className={cn("h-1.5 w-1.5 rounded-full", emp.status === "ACTIVE" ? "bg-emerald-500" : "bg-rose-500")} />
                      {emp.status === "ACTIVE" ? "Active" : "Suspended"}
                    </span>

                    <span className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide",
                      emp.role === "ADMIN" ? "bg-indigo-50 text-indigo-700" : "bg-blue-50 text-blue-700"
                    )}>
                      {emp.role}
                    </span>
                  </div>

                  {/* Profile info */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-full bg-amber-500 flex items-center justify-center font-extrabold text-white text-lg shadow-md shadow-amber-100">
                      {emp.name.charAt(0)}
                    </div>
                    <div className="overflow-hidden">
                      <h3 className="font-extrabold text-slate-900 truncate">{emp.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5 truncate">{emp.email}</p>
                    </div>
                  </div>

                  {/* Joined Date */}
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold mb-6">
                    <Calendar size={14} />
                    <span>Joined: {new Date(emp.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>

                {/* Operations & Suspensions Toggle */}
                <div className="border-t border-slate-50 pt-4 flex items-center justify-between mt-auto">
                  <button
                    onClick={() => toggleEmployeeStatus(emp.id)}
                    className={cn(
                      "flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition-all border",
                      emp.status === "ACTIVE"
                        ? "bg-rose-50 border-rose-100 text-rose-600 hover:bg-rose-100"
                        : "bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100"
                    )}
                  >
                    {emp.status === "ACTIVE" ? (
                      <>
                        <UserMinus size={14} /> Suspend Login
                      </>
                    ) : (
                      <>
                        <UserCheck size={14} /> Activate Login
                      </>
                    )}
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenEditModal(emp)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
                      title="Edit Profile"
                    >
                      <Edit size={16} />
                    </button>
                    {emp.email !== "admin@bakery.com" && (
                      <button
                        onClick={() => handleDelete(emp.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                        title="Remove Employee"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create/Edit Pop-up Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl border border-slate-100 relative animate-scale-up">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-colors"
              >
                <X size={20} />
              </button>

              <h2 className="text-2xl font-black text-slate-900 mb-6">
                {editingEmployee ? "Modify Staff Details" : "Add Staff Member"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                    placeholder="e.g. Sarah Connor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                    placeholder="e.g. sarah@bakery.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Roster Role</label>
                  <select
                    className="w-full rounded-xl border-slate-200 py-3 text-sm focus:border-amber-500 focus:ring-amber-500"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  >
                    <option value="CASHIER">CASHIER (Checkout & Billing)</option>
                    <option value="ADMIN">ADMIN (Full Dashboard Audits)</option>
                  </select>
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
                    {editingEmployee ? "Save Changes" : "Register Member"}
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
