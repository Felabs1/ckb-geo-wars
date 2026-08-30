import { ccc } from "@ckb-ccc/core";
import { Cursor } from "../boardState/Cursor.js";
import { RoundEntry } from "./RoundEntry.js";
import { bytesToHex } from "../boardState/bytesToHex.js";

/**
 * Bounded exception (see refactor plan): mirrors encodeOneRoundEntry.ts's
 * field order off one shared cursor — splitting further would obscure the
 * byte layout, not clarify it.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function decodeOneRoundEntry(cursor: Cursor): RoundEntry {
  const ts = Number(cursor.view.getBigUint64(cursor.pos, true));
  cursor.pos += 8;
  const iso = new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + 2)).trim().toUpperCase();
  cursor.pos += 2;
  const hasLock = cursor.bytes[cursor.pos++];
  let buyerLock = null;
  if (hasLock) {
    const codeHash = bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + 32));
    cursor.pos += 32;
    const hashType = ccc.hashTypeFromBytes(cursor.bytes.slice(cursor.pos, cursor.pos + 1));
    cursor.pos += 1;
    const argsLen = cursor.bytes[cursor.pos++];
    const args = bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + argsLen));
    cursor.pos += argsLen;
    buyerLock = { codeHash, hashType, args };
  }
  const nationLen = cursor.bytes[cursor.pos++];
  const nation = new TextDecoder().decode(cursor.bytes.slice(cursor.pos, cursor.pos + nationLen));
  cursor.pos += nationLen;
  const amountShannons = cursor.view.getBigUint64(cursor.pos, true);
  cursor.pos += 8;
  const paymentHash = bytesToHex(cursor.bytes.slice(cursor.pos, cursor.pos + 32));
  cursor.pos += 32;
  return { ts, iso, buyerLock, nation, amountShannons, paymentHash };
}
