import { ccc } from "@ckb-ccc/core";
import { EncodeBoardStateV2Input } from "./EncodeBoardStateV2Input.js";
import { buildDictionaries } from "./buildDictionaries.js";
import { encodeHeader } from "./encodeHeader.js";
import { encodeLockCodes } from "./encodeLockCodes.js";
import { encodeProtocolLock } from "./encodeProtocolLock.js";
import { encodeOwners } from "./encodeOwners.js";
import { encodeNations } from "../encodeNations.js";
import { encodeTiles } from "./encodeTiles.js";
import { hexToBytes } from "../hexToBytes.js";

/**
 * Bounded exception (see refactor plan): orchestrates the wire format in the
 * fixed section order the decoder expects — header -> lock codes -> protocol
 * lock -> owners -> nations -> tiles. Splitting this further would risk
 * silently reordering sections, not clarify anything.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function encodeBoardStateV2(input: EncodeBoardStateV2Input): Uint8Array {
  const nations = input.tiles.map((t) => t.nation);
  const { lockCodes, owners, nations: sortedNations } = buildDictionaries(input.ledger, nations, input.protocolLock);
  const accruedOwners = input.ledger.reduce((s, e) => s + e.balance, 0n);
  const roundRoot = hexToBytes(ccc.hashCkb(input.roundLogBytes));

  const header = encodeHeader({
    flags: input.flags,
    seasonId: input.seasonId,
    ts: input.ts,
    epoch: input.epoch,
    conquestCount: input.conquestCount,
    accruedProtocol: input.accruedProtocol,
    accruedOwners,
    roundRoot,
  });
  return new Uint8Array([
    ...header,
    ...encodeLockCodes(lockCodes),
    ...encodeProtocolLock(input.protocolLock, lockCodes),
    ...encodeOwners(owners, input.ledger, lockCodes),
    ...encodeNations(sortedNations),
    ...encodeTiles(input.tiles, owners, sortedNations),
  ]);
}
