import { ccc } from "@ckb-ccc/core";

/** Matches @ckb-ccc/core's own DEFAULT_MIN_FEE_RATE. */
const FALLBACK_FEE_RATE = 1000n;

/**
 * `client.getFeeRate()` crashes destructuring `{ mean, median }` when
 * `get_fee_rate_statistics` returns `null` — an observed quirk on a quiet
 * testnet with too little recent fee data to sample. Falls back to CKB's own
 * network-minimum fee rate on that specific failure, rather than either
 * crashing settlement or hardcoding the minimum forever (which would
 * underprice a real settlement during genuine congestion).
 */
export async function safeFeeRate(c: ccc.Client): Promise<bigint> {
  try {
    return await c.getFeeRate();
  } catch {
    return FALLBACK_FEE_RATE;
  }
}
