import type { RoundEntry } from "../../replay/index.js";
import { entries } from "./state.js";

/** A snapshot, not a drain — settlement can fail after this and must not
 *  have silently lost the log; resetRoundLog.ts clears it explicitly, only
 *  on confirmed success. */
export function takeRoundLog(): RoundEntry[] {
  return [...entries];
}
