import type { MutableRefObject } from "react";
import { chainDebug } from "../../../../chain";

export function checkLiveSessionGuard(liveSessionActiveRef: MutableRefObject<boolean>): boolean {
  if (!liveSessionActiveRef.current) return true;
  chainDebug.warn("Grid", "applyChainSnapshots skipped — live session active");
  return false;
}
