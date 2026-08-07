export function resolveNationButtonClassName(isActive: boolean): string {
  return `relative flex flex-col items-center justify-center min-h-[72px] p-2 rounded-lg border transition active:scale-95 ${isActive ? "bg-slate-700 border-slate-500 opacity-100 cursor-default" : "bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-500 cursor-pointer"}`;
}
