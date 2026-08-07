import { useRef } from "react";
import type { Nation } from "../../game/types";

export function useChainIntegrationRefs(nations: Record<string, Nation>) {
  const userLockHashRef = useRef<string | null>(null);
  const userAddressRef = useRef<string | null>(null);
  const syncingRef = useRef(false);
  const nationsRef = useRef(nations);
  nationsRef.current = nations;
  return { userLockHashRef, userAddressRef, syncingRef, nationsRef };
}

export type ChainIntegrationRefs = ReturnType<typeof useChainIntegrationRefs>;
