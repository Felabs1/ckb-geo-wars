import { NONE } from "./constants.js";
/** Dedupe owners/nations across all tiles so each tile costs only 12 bytes. */
export function buildDictionaries(tiles) {
    const owners = [], nations = [];
    for (const t of tiles) {
        if (t.ownerLockHash && !owners.includes(t.ownerLockHash))
            owners.push(t.ownerLockHash);
        if (t.nation && t.nation !== "Unclaimed" && !nations.includes(t.nation))
            nations.push(t.nation);
    }
    if (owners.length >= NONE)
        throw new Error("too many distinct owners to encode");
    if (nations.length >= NONE)
        throw new Error("too many distinct nations to encode");
    return { owners, nations };
}
