import { chainDebug } from "../../../../chain";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function warnBlockedNoPledge(showToast: ShowToastFn): void {
  chainDebug.warn("UI", "conquer blocked — no pledge");
  showToast("Pledge allegiance first", "error");
}
