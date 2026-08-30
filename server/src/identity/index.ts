/**
 * Canonical player identity across this server = a CKB lock. `resolveIdentity`
 * reduces it to a hash for fast live-board comparisons; `resolveLock` keeps
 * the full script, which is what board state v2 stores per owner so a payout
 * can be built directly from the settled board with no transaction scanning.
 *
 * Live players join with a CKB address; a settled/backfilled v1 board only
 * ever had lock hashes (that's all it stored) — resolving once, at join time,
 * means the live board and the settled board always compare like with like.
 * See resolveIdentity.ts for why the alternative (comparing raw addresses
 * against lock hashes) silently breaks ownership checks after a restart.
 */
export { resolveIdentity } from "./resolveIdentity.js";
export { resolveLock } from "./resolveLock.js";
export type { LockRef } from "./LockRef.js";
