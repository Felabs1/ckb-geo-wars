import type { RoundEntry } from "../replay/index.js";

export function logSettleStart(entries: RoundEntry[]): void {
  const summary = entries.map((e) => `${e.iso}->${e.nation}`).join(", ");
  console.log(`[settle] replaying ${entries.length} round-log entr${entries.length === 1 ? "y" : "ies"} to CKB: ${summary}`);
}
