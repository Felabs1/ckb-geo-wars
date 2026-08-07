import { ccc } from "@ckb-ccc/core";
import { StateTile } from "../boardState/index.js";
import { FinalTile } from "./types.js";
import { resolveOwnerLockHash } from "./resolveOwnerLockHash.js";

export async function buildOneStateTile(t: FinalTile, c: ccc.Client): Promise<StateTile> {
  return {
    iso: t.iso,
    ownerLockHash: await resolveOwnerLockHash(t.ownerAddress, c),
    nation: t.ownerNation,
    price: BigInt(Math.max(0, Math.round(t.price * 100_000_000))),
  };
}
