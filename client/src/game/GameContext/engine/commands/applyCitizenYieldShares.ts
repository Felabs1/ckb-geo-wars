import type { Dispatch, SetStateAction } from "react";
import type { TributeShare } from "../../../tribute";

export function applyCitizenYieldShares(setCitizenYields: Dispatch<SetStateAction<Record<string, number>>>, shares: TributeShare[]): void {
  setCitizenYields((prev) => {
    const next = { ...prev };
    shares.forEach((s) => { next[s.citizenId] = (next[s.citizenId] ?? 0) + s.amount; });
    return next;
  });
}
