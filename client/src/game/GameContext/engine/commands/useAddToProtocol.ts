import { useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";

export function useAddToProtocol(setProtocolTreasury: Dispatch<SetStateAction<number>>) {
  return useCallback((amount: number) => {
    if (amount > 0) setProtocolTreasury((t) => t + amount);
  }, [setProtocolTreasury]);
}
