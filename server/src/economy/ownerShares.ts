import { EligibleOwner } from "./EligibleOwner.js";
import { OwnerShare } from "./OwnerShare.js";
import { MAX_OWNER_TRIBUTE_SHARE_BPS, BPS_DENOM } from "./constants.js";

/**
 * Proportional split by empire, capped at MAX_OWNER_TRIBUTE_SHARE_BPS per
 * owner — ported from the client demo's capTributeShares.ts. Whatever the cap
 * (or an empty eligible list) leaves unallocated returns to the protocol,
 * same as every other crumb in this format (see plan item 25).
 */
export function ownerShares(pool: bigint, eligible: EligibleOwner[]): { shares: OwnerShare[]; toProtocol: bigint } {
  if (eligible.length === 0 || pool <= 0n) return { shares: [], toProtocol: pool };
  const totalEmpire = eligible.reduce((s, e) => s + e.empire, 0n);
  const cap = (pool * MAX_OWNER_TRIBUTE_SHARE_BPS) / BPS_DENOM;
  let allocated = 0n;
  const shares = eligible.map((e) => {
    const raw = (pool * e.empire) / totalEmpire;
    const amount = raw > cap ? cap : raw;
    allocated += amount;
    return { lock: e.lock, amount };
  });
  return { shares, toProtocol: pool - allocated };
}
