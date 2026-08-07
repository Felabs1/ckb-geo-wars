import type { Dispatch, SetStateAction } from "react";
import { getHotspotRank, getSwitchFee } from "../../game/allegiance";
import type { PendingSwitch } from "./useTacticalPanelState";

interface NationSelectDeps {
  setShowNationPicker: Dispatch<SetStateAction<boolean>>;
  hasPledged: boolean;
  pledgeNation: (nationName: string, color: string) => void;
  topSuperpowers: string[];
  setPendingSwitch: Dispatch<SetStateAction<PendingSwitch | null>>;
}

export function makeNationSelectHandler(deps: NationSelectDeps) {
  return (nation: string, color: string) => {
    deps.setShowNationPicker(false);
    if (!deps.hasPledged) { deps.pledgeNation(nation, color); return; }
    const fee = getSwitchFee(nation, deps.topSuperpowers);
    const rank = getHotspotRank(nation, deps.topSuperpowers);
    deps.setPendingSwitch({ nation, color, fee, rank });
  };
}
