import { loadKey } from "./loadKey.js";

/** Computed once at module load and read by settlementConfigured/settleBoard —
 *  never re-invoke loadKey() per call. */
export const SETTLE_KEY = loadKey();
