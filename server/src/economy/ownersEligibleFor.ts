import type { LockRef } from "../identity/index.js";
import { EligibleOwner } from "./EligibleOwner.js";
import { lockHashKey } from "./lockHashKey.js";
import { MIN_EMPIRE_FOR_TRIBUTE_SHANNONS } from "./constants.js";

interface EmpireTile {
  owner: LockRef | null;
  nation: string;
  price: bigint;
}

/**
 * The "citizens" of a nation, faithfully ported from the client demo's
 * personalEmpireValue.ts: real owners standing in for the fabricated bot
 * citizens, since this server has no separate pledge registry — an owner's
 * empire here is exactly what personalEmpireValue computed there, the sum of
 * their tiles' price within this nation. Below the minimum empire threshold
 * is excluded, same as the demo's no-free-rider gate.
 */
export function ownersEligibleFor(tiles: EmpireTile[], nation: string): EligibleOwner[] {
  const empireByKey = new Map<string, { lock: LockRef; empire: bigint }>();
  for (const t of tiles) {
    if (!t.owner || t.nation !== nation) continue;
    const key = lockHashKey(t.owner);
    const entry = empireByKey.get(key);
    if (entry) entry.empire += t.price;
    else empireByKey.set(key, { lock: t.owner, empire: t.price });
  }
  return [...empireByKey.values()].filter((e) => e.empire >= MIN_EMPIRE_FOR_TRIBUTE_SHANNONS);
}
