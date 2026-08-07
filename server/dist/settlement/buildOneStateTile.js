import { resolveOwnerLockHash } from "./resolveOwnerLockHash.js";
export async function buildOneStateTile(t, c) {
    return {
        iso: t.iso,
        ownerLockHash: await resolveOwnerLockHash(t.ownerAddress, c),
        nation: t.ownerNation,
        price: BigInt(Math.max(0, Math.round(t.price * 100_000_000))),
    };
}
