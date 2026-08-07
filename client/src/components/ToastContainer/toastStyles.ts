import { ToastType } from "../../game/types";

export const TOAST_STYLES: Record<ToastType, { bg: string; icon: string }> = {
  info: { bg: "bg-slate-800 border-slate-600", icon: "ℹ️" },
  success: { bg: "bg-amber-900 border-amber-500", icon: "💸" },
  warning: { bg: "bg-red-900 border-red-500", icon: "⚔️" },
  error: { bg: "bg-red-900 border-red-500", icon: "❌" },
};
