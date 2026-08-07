/** The authoritative per-territory state. Unclaimed territories are absent from
 *  the board map and implicitly sit at BASE_PRICE / "Unclaimed". */
export const board = new Map();
export const clients = new Map();
export const alive = new WeakMap();
// Settlement rewrites the on-chain territory owners once per game. Guard against
// double-settle. nationNames (from clients) maps nation name -> on-chain id.
export let settlement = null;
export let settling = false;
export let nationNames = [];
export function setSettlement(v) {
    settlement = v;
}
export function setSettling(v) {
    settling = v;
}
export function setNationNames(v) {
    nationNames = v;
}
