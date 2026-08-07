import type { Dispatch, SetStateAction } from "react";
import type { PendingSwitch } from "./useTacticalPanelState";

type SwitchNationFn = (nationName: string, color: string, fee: number) => boolean;

export function makeConfirmSwitchHandler(pendingSwitch: PendingSwitch | null, switchNation: SwitchNationFn, setPendingSwitch: Dispatch<SetStateAction<PendingSwitch | null>>) {
  return () => {
    if (!pendingSwitch) return;
    const ok = switchNation(pendingSwitch.nation, pendingSwitch.color, pendingSwitch.fee);
    if (ok) setPendingSwitch(null);
  };
}
