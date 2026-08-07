import { chainDebug } from "../../chain";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";

export function logUserLockHashStatus(refs: ChainIntegrationRefs): void {
  if (refs.userLockHashRef.current) {
    chainDebug.step("Sync", "user lock hash", { lockHash: refs.userLockHashRef.current });
  } else {
    chainDebug.warn("Sync", "no signer — syncing without user lock hash");
  }
}
