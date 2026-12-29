import { ArrowRight, Menu, Sparkles, X } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
export function PublicLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#fffaf3] text-slate-900 public-glow">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link to="/" className="flex items-center gap-2 text-xl font-black">
          <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-amber-300">
            <Sparkles size={18} />
          </span>
          talvora
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
          <a href="#platform">Platform</a>
          <a href="#why">Why Talvora</a>
          <Link to="/login">Sign in</Link>
          <Link
            to="/app"
            className="rounded-full bg-slate-950 px-5 py-3 text-white"
          >
            Get started <ArrowRight className="ml-2 inline" size={15} />
          </Link>
        </nav>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {open && (
        <nav className="mx-6 grid gap-3 rounded-2xl bg-white p-5 shadow-xl md:hidden">
          <a href="#platform">Platform</a>
          <Link to="/login">Sign in</Link>
          <Link
            to="/app"
            className="rounded-full bg-slate-950 px-4 py-3 text-center text-white"
          >
            Get started
          </Link>
        </nav>
      )}
      <Outlet />
      <footer className="mx-auto mt-20 flex max-w-7xl justify-between border-t border-slate-200/80 px-6 py-8 text-sm text-slate-500 lg:px-10">
        <span>© 2026 Talvora, Inc.</span>
        <span className="flex gap-5">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </span>
      </footer>
    </div>
  );
}
