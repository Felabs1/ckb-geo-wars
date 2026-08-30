import type { LockRef } from "../identity/index.js";

/** One conquest's economic facts — the logical, in-memory form recorded live
 *  during play (see geo-server/roundLog/) and replayed at settlement. The
 *  wire (indexed) form only exists at encode/decode time — see encodeRoundLog.ts. */
export interface RoundEntry {
  ts: number;
  iso: string;
  /** null when the buyer's lock couldn't be resolved (anonymous play) — the
   *  tile still flips nation/price for scoring, but settles unclaimed, same
   *  as an unresolvable v1 owner (see boardState/v2/upconvertV1.ts). */
  buyerLock: LockRef | null;
  nation: string;
  amountShannons: bigint;
  paymentHash: string;
}
