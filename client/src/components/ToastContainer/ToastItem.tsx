import React from "react";
import type { Toast } from "../../game/types";
import { TOAST_STYLES } from "./toastStyles";

const ToastItem: React.FC<{ toast: Toast }> = ({ toast }) => {
  const style = TOAST_STYLES[toast.type];
  return (
    <div className={`toast-enter toast-enter-active ${style.bg} border p-3 rounded shadow-lg text-white text-sm font-bold flex items-center gap-3`}>
      <span>{style.icon}</span>
      <span>{toast.message}</span>
    </div>
  );
};

export default ToastItem;
