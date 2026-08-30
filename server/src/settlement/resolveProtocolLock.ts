import { ccc } from "@ckb-ccc/core";
import { LockRef } from "../identity/index.js";

const CONFIGURED = process.env.GEO_PROTOCOL_LOCK?.trim() || null;

/**
 * The protocol treasury lock — fixed once at genesis, carried forward
 * unchanged on every later settlement (an ongoing board's protocol lock is
 * never re-resolved; see settleBoard.ts). Configure via GEO_PROTOCOL_LOCK
 * (JSON: {"codeHash","hashType","args"}); with nothing configured and no
 * prior board, falls back to the settler's own lock, so a fresh deploy works
 * with zero extra config — replace it with a real, separately-held lock
 * before real fees move through it.
 */
export function resolveProtocolLock(settlerLock: ccc.Script, previous: LockRef | undefined): LockRef {
  if (previous) return previous;
  if (CONFIGURED) return JSON.parse(CONFIGURED) as LockRef;
  return { codeHash: settlerLock.codeHash, hashType: settlerLock.hashType, args: settlerLock.args };
}
