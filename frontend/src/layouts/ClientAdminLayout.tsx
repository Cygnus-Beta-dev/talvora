import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
const nav = [
  { to: "/app", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/app/employees", label: "Employees", icon: Users },
  { to: "/app/insights", label: "Insights", icon: LayoutDashboard },
  { to: "/app/billing", label: "Billing", icon: CreditCard },
  { to: "/app/settings", label: "Settings", icon: Settings },
];
export function ClientAdminLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f4f8f6] text-slate-900">
      <aside
        className={`${open ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-emerald-100 bg-white p-5 transition-transform lg:translate-x-0`}
      >
        <div className="mb-9 flex items-center justify-between">
          <NavLink
            to="/app"
            className="flex items-center gap-3 text-xl font-black"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-emerald-600 text-white">
              <BriefcaseBusiness size={18} />
            </span>
            talvora
          </NavLink>
          <button onClick={() => setOpen(false)} className="lg:hidden">
            <X />
          </button>
        </div>
        <div className="mb-8 flex items-center gap-3 rounded-2xl bg-emerald-50 p-3">
          <div className="grid size-10 place-items-center rounded-xl bg-emerald-600 font-bold text-white">
            AC
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">Acme Corporation</p>
            <p className="text-xs text-emerald-700">Growth plan</p>
          </div>
          <ChevronDown size={16} className="ml-auto text-slate-400" />
        </div>
        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[.18em] text-slate-400">
          Workspace
        </p>
        <nav className="grid gap-1">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              end={end}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${isActive ? "bg-emerald-600 text-white" : "text-slate-500 hover:bg-emerald-50 hover:text-emerald-800"}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button className="mt-auto flex items-center gap-3 px-3 py-3 text-sm text-slate-500">
          <LogOut size={18} />
          Sign out
        </button>
      </aside>
      <div className="lg:pl-72">
        <header className="flex h-20 items-center justify-between border-b border-emerald-100 bg-white/80 px-6 lg:px-10">
          <button onClick={() => setOpen(true)} className="lg:hidden">
            <Menu />
          </button>
          <span className="hidden text-sm text-slate-500 sm:block">
            Acme Corporation / Workspace
          </span>
          <div className="flex items-center gap-5">
            <Bell size={19} className="text-slate-400" />
            <div className="flex items-center gap-3 border-l border-emerald-100 pl-5">
              <div className="grid size-9 place-items-center rounded-full bg-amber-100 text-sm font-bold text-amber-800">
                JD
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold">Jordan Davis</p>
                <p className="text-xs text-slate-500">Company admin</p>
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
