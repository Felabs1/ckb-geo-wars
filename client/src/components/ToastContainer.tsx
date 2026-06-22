import React from "react";
import { useGame } from "../game/GameContext";
import { ToastType } from "../game/types";

const TOAST_STYLES: Record<
  ToastType,
  { bg: string; icon: string }
> = {
  info: { bg: "bg-slate-800 border-slate-600", icon: "ℹ️" },
  success: { bg: "bg-amber-900 border-amber-500", icon: "💸" },
  warning: { bg: "bg-red-900 border-red-500", icon: "⚔️" },
  error: { bg: "bg-red-900 border-red-500", icon: "❌" },
};

const ToastContainer: React.FC = () => {
  const { toasts } = useGame();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-72 pointer-events-none">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type];
        return (
          <div
            key={toast.id}
            className={`toast-enter toast-enter-active ${style.bg} border p-3 rounded shadow-lg text-white text-sm font-bold flex items-center gap-3`}
          >
            <span>{style.icon}</span>
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
