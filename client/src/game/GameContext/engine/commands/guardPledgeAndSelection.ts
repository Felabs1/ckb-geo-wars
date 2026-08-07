import type { MutableRefObject } from "react";
import type { Tile } from "../../../types";
import { chainDebug } from "../../../../chain";
import { warnBlockedNoPledge } from "./warnBlockedNoPledge";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function guardPledgeAndSelection(myNationRef: MutableRefObject<string>, selectedHexId: string | null, gridRef: MutableRefObject<Record<string, Tile>>, showToast: ShowToastFn): Tile | null {
  if (myNationRef.current === "") { warnBlockedNoPledge(showToast); return null; }
  if (!selectedHexId || !gridRef.current[selectedHexId]) {
    chainDebug.warn("UI", "conquer blocked — no selected tile");
    return null;
  }
  return gridRef.current[selectedHexId];
}
