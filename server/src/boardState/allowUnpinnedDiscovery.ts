/**
 * Lock-based discovery of the state cell is forgeable — a lock only
 * constrains who may SPEND a cell, not who may CREATE one, so anyone can
 * plant a decoy cell at the settler's own lock. If it has a newer timestamp
 * than the real board, `findStateCellByType`'s cache latches onto its Type ID
 * args for the rest of the process's life. Once GEO_STATE_TYPE_ARGS is pinned
 * this path is never reached at all.
 *
 * Defaults to allowed outside production, so local dev keeps working with no
 * extra config, and refused in production unless explicitly opted into —
 * pin the args instead (see /healthz's stateTypeArgs after the first
 * settlement, or run `npm run discover-state` once).
 */
export function allowUnpinnedDiscovery(): boolean {
  const override = process.env.GEO_ALLOW_UNPINNED;
  if (override !== undefined) return override === "1" || override.toLowerCase() === "true";
  return process.env.NODE_ENV !== "production";
}
