import { ccc } from "@ckb-ccc/core";
import {
  encodeBoardState,
  findStateCell,
  getStateLock,
  getStateTypeScript,
  setStateTypeArgs,
} from "../boardState/index.js";
import { SettlementResult } from "./types.js";
import { SETTLE_KEY } from "./settleKey.js";
import { client } from "../ckb/index.js";
import { resolveProtocolLock } from "./resolveProtocolLock.js";
import { computeNeededCapacity } from "./computeNeededCapacity.js";
import { buildSettleTx } from "./buildSettleTx.js";
import { logStateTypeArgs } from "./logStateTypeArgs.js";
import { replayRound, buildLedger, encodeRoundLog } from "../replay/index.js";
import type { RoundEntry, ReplayState } from "../replay/index.js";
import { lockHashKey } from "../economy/index.js";

/**
 * Bounded exception (see refactor plan): orchestrates settlement in strict
 * required order. `findStateCell` MUST be called exactly once — its result
 * (`previous`) seeds the replay AND is reused for the tx's inputs (inside
 * buildSettleTx) and the `created` flag below.
 *
 * The settled board is REPLAYED from `previous` + `entries`, never taken as
 * a live-board snapshot — that's what makes it provably consistent with the
 * round log the witness commits to (see replay/verifyTransition.ts).
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export async function settleBoard(entries: RoundEntry[]): Promise<SettlementResult> {
  if (!SETTLE_KEY) {
    throw new Error("settlement key not configured (set GEO_SETTLE_KEY_FILE to a funded testnet key)");
  }
  const c = client();
  const signer = new ccc.SignerCkbPrivateKey(c, SETTLE_KEY);
  const lock = await getStateLock(c);
  if (!lock) throw new Error("could not derive the settler lock from GEO_SETTLE_KEY");

  const previous = await findStateCell(c);
  const protocolLock = resolveProtocolLock(lock, previous?.state.protocolLock);

  const initial: ReplayState = {
    tiles: previous?.state.tiles ?? [],
    balances: new Map((previous?.state.ledger ?? []).map((e) => [lockHashKey(e.lock), e])),
    accruedProtocol: previous?.state.accruedProtocol ?? 0n,
  };
  // Late-season discount stays inert (seasonDurationMs=0) until real season
  // timing exists — see economy/effectiveListedPrice.ts.
  const replayed = replayRound(initial, entries, 0, 0);
  const ledger = buildLedger(replayed.tiles, replayed.balances);
  const seasonId = previous?.state.seasonId ?? 0;
  const epoch = (previous?.state.epoch ?? -1) + 1;
  const roundLogBytes = encodeRoundLog(seasonId, epoch, entries);

  const data = encodeBoardState({
    ts: Date.now(),
    seasonId,
    epoch,
    flags: previous?.state.flags ?? 0,
    protocolLock,
    tiles: replayed.tiles,
    ledger,
    accruedProtocol: replayed.accruedProtocol,
    roundLogBytes,
    conquestCount: entries.length,
  });

  // Sized with a real Type ID script so the cell can always hold one, whether we
  // are reusing the previous args or minting fresh ones.
  const sizingType = await getStateTypeScript(c, previous?.type?.args ?? `0x${"00".repeat(32)}`);
  const capacity = computeNeededCapacity(lock, data.length, sizingType);
  const { txHash, typeArgs } = await buildSettleTx(c, signer, lock, data, previous, capacity, roundLogBytes);

  setStateTypeArgs(typeArgs);
  logStateTypeArgs(typeArgs, !previous?.type);

  return { txHash, tiles: replayed.tiles.length, created: !previous, typeArgs };
}
