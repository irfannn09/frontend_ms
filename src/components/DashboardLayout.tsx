import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";
import {
  Calendar,
  LayoutDashboard,
  Tag,
  Mic2,
  CalendarDays,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { path: "/dashboard/categories", label: "Kategori", icon: Tag },
  { path: "/dashboard/speakers", label: "Pembicara", icon: Mic2 },
  { path: "/dashboard/events", label: "Event", icon: CalendarDays },
  { path: "/dashboard/biodata", label: "Biodata", icon: User },
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { nim, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Berhasil logout. Sampai jumpa!");
    navigate("/login");
  };

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <>
      {/* Brand */}
      <div className="p-5 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center flex-shrink-0">
            <Calendar size={18} className="text-indigo-400" />
          </div>
          <div>
            <h1 className="font-display text-base font-bold text-white leading-tight">EventHub</h1>
            <p className="text-xs text-slate-500">Management System</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="p-3 flex-1 space-y-1">
        {navItems.map((item) => {
          const active = isActive(item.path, item.exact);
          return (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path);
                setSidebarOpen(false);
              }}
              className={`sidebar-link w-full ${active ? "active" : ""}`}
            >
              <item.icon size={16} className="flex-shrink-0" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* User info + logout */}
      <div className="p-3 border-t border-slate-700/50">
        <div className="glass-card p-3 mb-2">
          <p className="text-xs text-slate-500 mb-0.5">Login sebagai</p>
          <p className="text-sm font-mono font-medium text-indigo-300">{nim}</p>
        </div>
        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-900/20"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-surface-950">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 bg-slate-900/80 border-r border-slate-700/50 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-64 flex flex-col bg-slate-900 border-r border-slate-700">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 bg-slate-900/80 border-b border-slate-700/50">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <Menu size={20} />
          </button>
          <h1 className="font-display text-lg font-bold text-white">EventHub</h1>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
