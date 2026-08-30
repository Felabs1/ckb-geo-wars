import { ccc } from "@ckb-ccc/core";
import { RoundEntry } from "./RoundEntry.js";
import { hexToBytes } from "../boardState/hexToBytes.js";

/**
 * Self-contained per entry (no shared dictionary) — deliberately simpler
 * than a maximally compact wire format. Witness bytes cost tx-size fee only,
 * not cell capacity, so the extra bytes are cheap; a later phase can compact
 * this with shared indices once a Rust parser actually needs the savings.
 *
 * ts u64le | iso[2] | hasLock u8 | (codeHash[32] | hashType u8 | argsLen u8 |
 * args)? | nationLen u8 | nation utf8 | amount u64le | paymentHash[32]
 */
export function encodeOneRoundEntry(entry: RoundEntry): number[] {
  const out: number[] = [];
  const ts = new Uint8Array(8);
  new DataView(ts.buffer).setBigUint64(0, BigInt(entry.ts), true);
  out.push(...ts, ...new TextEncoder().encode(entry.iso.toUpperCase().padEnd(2, " ").slice(0, 2)));
  if (entry.buyerLock) {
    const args = hexToBytes(entry.buyerLock.args);
    out.push(1, ...hexToBytes(entry.buyerLock.codeHash), ...ccc.hashTypeToBytes(entry.buyerLock.hashType), args.length, ...args);
  } else {
    out.push(0);
  }
  const nation = new TextEncoder().encode(entry.nation).slice(0, 255);
  out.push(nation.length, ...nation);
  const amount = new Uint8Array(8);
  new DataView(amount.buffer).setBigUint64(0, entry.amountShannons, true);
  out.push(...amount, ...hexToBytes(entry.paymentHash));
  return out;
}
