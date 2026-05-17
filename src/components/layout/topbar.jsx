"use client";

import { Bell, Search, LogOut, Menu } from "lucide-react";
import { signOut } from "next-auth/react";

export function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8 shadow-sm">
      <div className="flex items-center lg:hidden">
        <Menu className="h-6 w-6 text-slate-600" />
      </div>
      
      <div className="hidden max-w-md flex-1 lg:flex">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full rounded-md border-0 bg-slate-100 py-1.5 pl-10 pr-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-amber-500 sm:text-sm sm:leading-6"
            placeholder="Search products, orders..."
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <button className="relative text-slate-600 hover:text-amber-500 transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>

        <div className="flex items-center space-x-3 border-l pl-6">
          <button 
            onClick={() => signOut()}
            className="flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
