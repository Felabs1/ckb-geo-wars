import type { Nation } from "../../../types";
import { stringToColor } from "../../../utils";

export function resolveSnapshotColor(ownerNation: string, isPlayerOwner: boolean, myNationColor: string, nations: Record<string, Nation>): string {
  if (ownerNation === "Unclaimed") return "#1e293b";
  if (isPlayerOwner && myNationColor) return myNationColor;
  return nations[ownerNation]?.color ?? stringToColor(ownerNation);
}
