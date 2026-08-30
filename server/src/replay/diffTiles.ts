import type { StateTile } from "../boardState/index.js";
import { lockHashKey } from "../economy/index.js";

function ownerKey(o: StateTile["owner"]): string {
  return o ? lockHashKey(o) : "none";
}

export function diffTiles(replayed: StateTile[], claimed: StateTile[]): string | null {
  if (replayed.length !== claimed.length) return `tile count mismatch: replayed ${replayed.length}, claimed ${claimed.length}`;
  const byIso = new Map(claimed.map((t) => [t.iso, t]));
  for (const t of replayed) {
    const other = byIso.get(t.iso);
    if (!other) return `tile ${t.iso} missing from claimed board`;
    if (ownerKey(t.owner) !== ownerKey(other.owner)) return `tile ${t.iso} owner mismatch`;
    if (t.nation !== other.nation) return `tile ${t.iso} nation mismatch: replayed ${t.nation}, claimed ${other.nation}`;
    if (t.price !== other.price) return `tile ${t.iso} price mismatch: replayed ${t.price}, claimed ${other.price}`;
  }
  return null;
}
