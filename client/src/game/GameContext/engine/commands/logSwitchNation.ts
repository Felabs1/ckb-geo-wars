import { SwitchNationDeps } from "./SwitchNationDeps";

export function logSwitchNation(previous: string, nationName: string, fee: number, deps: SwitchNationDeps): void {
  deps.logTx(`[SWITCH] ${previous} → ${nationName} · fee $${fee.toFixed(3)} → protocol`, "text-amber-400 font-bold");
  deps.showToast(`Defected to ${nationName}`, "warning");
}
