export function computeConquerButtonClassName(canExecute: boolean, canConquer: boolean, canRegister: boolean): string {
  const base = "w-full font-bold py-4 rounded-lg transition-all flex justify-center items-center gap-2";
  if (canExecute) return `${base} bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 border border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]`;
  if (canConquer) return `${base} bg-amber-900/40 hover:bg-amber-900/60 border border-amber-500/50 text-amber-200`;
  if (canRegister) return `${base} bg-slate-700 border border-slate-600 text-slate-500 opacity-50 cursor-not-allowed`;
  return `${base} bg-slate-700 border border-slate-600 text-slate-400 opacity-60 cursor-not-allowed`;
}
