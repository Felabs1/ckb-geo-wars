import { stateTypeArgsPinned } from "../boardState/index.js";

/**
 * Print the Type ID args after settlement. Until the operator pins them, board
 * discovery falls back to a lock-based search that a decoy cell could poison —
 * so when they are unpinned this has to be loud, not a debug line.
 */
export function logStateTypeArgs(typeArgs: string, minted: boolean): void {
  if (stateTypeArgsPinned()) return;
  console.log(`[settle] state cell Type ID args${minted ? " (newly minted)" : ""}: ${typeArgs}`);
  console.log("[settle] pin these to make board discovery tamper-proof:");
  console.log(`[settle]   server: GEO_STATE_TYPE_ARGS=${typeArgs}`);
  console.log(`[settle]   client: REACT_APP_GEO_STATE_TYPE_ARGS=${typeArgs}`);
}
