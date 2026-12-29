import { Sparkles } from "lucide-react";

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`grid size-9 place-items-center rounded-xl ${dark ? "bg-white text-emerald-600" : "bg-slate-950 text-amber-300"}`}
    >
      <Sparkles size={18} />
    </span>
  );
}
