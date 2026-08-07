import { SwitchNationDeps } from "./SwitchNationDeps";

export function guardSwitchNation(nationName: string, fee: number, deps: SwitchNationDeps): boolean {
  if (deps.myNationRef.current === "" || nationName === deps.myNationRef.current) return false;
  if (deps.wallet < fee) {
    deps.showToast("Insufficient balance for nation switch", "error");
    return false;
  }
  return true;
}
