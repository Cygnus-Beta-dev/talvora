import {
  Bell,
  Building2,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  Users,
  X,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
const nav = [
  { to: "/platform", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/platform/companies", label: "Companies", icon: Building2 },
  { to: "/platform/subscriptions", label: "Subscriptions", icon: CreditCard },
  { to: "/platform/users", label: "Platform users", icon: Users },
];
export function SuperAdminLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#0b1020] text-slate-100">
      <aside
        className={`${open ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-white/10 bg-[#11182c] p-5 transition-transform lg:translate-x-0`}
      >
        <div className="mb-10 flex items-center justify-between">
          <NavLink
            to="/platform"
            className="flex items-center gap-3 text-xl font-black"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-indigo-500">
              <Shield size={18} />
            </span>
            talvora{" "}
            <span className="rounded bg-indigo-500/15 px-2 py-1 text-[10px] uppercase tracking-widest text-indigo-300">
              platform
            </span>
          </NavLink>
          <button onClick={() => setOpen(false)} className="lg:hidden">
            <X />
          </button>
        </div>
        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[.18em] text-slate-500">
          Manage platform
        </p>
        <nav className="grid gap-1">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              end={end}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${isActive ? "bg-indigo-500 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-indigo-400/15 bg-indigo-500/10 p-4 text-xs text-slate-400">
          Need a hand? Review your platform health and support queue.
        </div>
        <button className="mt-4 flex items-center gap-3 px-3 py-3 text-sm text-slate-400">
          <LogOut size={18} />
          Sign out
        </button>
      </aside>
      <div className="lg:pl-72">
        <header className="flex h-20 items-center justify-between border-b border-white/10 px-6 lg:px-10">
          <button onClick={() => setOpen(true)} className="lg:hidden">
            <Menu />
          </button>
          <span className="hidden text-sm text-slate-400 sm:block">
            Platform control center / Overview
          </span>
          <div className="flex items-center gap-5">
            <Bell size={19} className="text-slate-400" />
            <div className="flex items-center gap-3 border-l border-white/10 pl-5">
              <div className="grid size-9 place-items-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                RK
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold">Ravi Kumar</p>
                <p className="text-xs text-slate-500">Super administrator</p>
              </div>
            </div>
          </div>
        </header>
        <main className="p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
