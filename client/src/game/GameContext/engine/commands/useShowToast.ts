import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Toast, ToastType } from "../../../types";
import { nextId } from "../../persistence";

export function useShowToast(setToasts: Dispatch<SetStateAction<Toast[]>>) {
  return useCallback((message: string, type: ToastType = "info") => {
    const id = nextId();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3300);
  }, [setToasts]);
}
