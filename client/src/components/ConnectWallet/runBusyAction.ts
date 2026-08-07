import type { Dispatch, SetStateAction } from "react";

type ShowChainToastFn = (message: string, type: "info" | "success" | "warning" | "error") => void;

export async function runBusyAction(setBusy: Dispatch<SetStateAction<boolean>>, showChainToast: ShowChainToastFn, action: () => Promise<void>): Promise<void> {
  setBusy(true);
  try {
    await action();
  } catch (err) {
    showChainToast(err instanceof Error ? err.message : "Wallet error", "error");
  } finally {
    setBusy(false);
  }
}
