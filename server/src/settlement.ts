/**
 * Phase 3 — settle the Fiber session's final board onto CKB testnet.
 *
 * play on Fiber (fast)  ->  game ends  ->  the WHOLE final board is written into
 * ONE state cell on CKB  ->  any device reads that cell and syncs to the same
 * board. See boardState.ts for the cell/encoding rationale.
 *
 * The settlement re-spends the previous state cell, so only the first settlement
 * costs capacity; later ones are just transaction fees.
 *
 * Config (server env):
 *   GEO_SETTLE_KEY / GEO_SETTLE_KEY_FILE — funded testnet key (file accepts the
 *     fnn `exported-key` 128-hex = privkey(64)+chaincode(64); first 64 used).
 *   CKB_RPC_URL — default https://testnet.ckbapp.dev/
 */
import { ccc } from "@ckb-ccc/core";
import { readFileSync } from "node:fs";
import {
  encodeBoardState,
  findStateCell,
  getStateLock,
  type BoardState,
  type StateTile,
} from "./boardState.js";

const CKB_RPC_URL = process.env.CKB_RPC_URL ?? "https://testnet.ckbapp.dev/";
const EXPLORER = "https://testnet.explorer.nervos.org/transaction/";

function loadKey(): string | null {
  const raw = process.env.GEO_SETTLE_KEY?.trim();
  if (raw) return raw.startsWith("0x") ? raw : `0x${raw}`;
  const file = process.env.GEO_SETTLE_KEY_FILE;
  if (file) {
    try {
      const first = readFileSync(file, "utf8").trim().split("\n")[0].trim();
      return `0x${first.replace(/^0x/, "").slice(0, 64)}`;
    } catch {
      return null;
    }
  }
  return null;
}

const SETTLE_KEY = loadKey();
export function settlementConfigured(): boolean {
  return SETTLE_KEY !== null;
}
export function explorerUrl(txHash: string): string {
  return EXPLORER + txHash;
}

/** One territory's final live-game state (input to settlement). */
export interface FinalTile {
  iso: string;
  /** Winner's CKB address (the Fikey owner address), or "" if unclaimed. */
  ownerAddress: string;
  ownerNation: string;
  /** Price in game CKB units (float), converted to shannons on-chain. */
  price: number;
}

export interface SettlementResult {
  txHash: string;
  tiles: number;
  /** True when this settlement created the state cell for the first time. */
  created: boolean;
}

function client(): ccc.Client {
  return new ccc.ClientPublicTestnet({ url: CKB_RPC_URL });
}

/** Read the currently settled board from CKB (used on server boot + by clients). */
export async function readSettledBoard(): Promise<BoardState | null> {
  const found = await findStateCell(client());
  return found?.state ?? null;
}

/**
 * Write the final live board to CKB. Always settles the whole board, so it never
 * depends on which territories happen to exist on-chain already.
 */
export async function settleBoard(
  finalTiles: FinalTile[]
): Promise<SettlementResult> {
  if (!SETTLE_KEY) {
    throw new Error(
      "settlement key not configured (set GEO_SETTLE_KEY_FILE to a funded testnet key)"
    );
  }
  const c = client();
  const signer = new ccc.SignerCkbPrivateKey(c, SETTLE_KEY);
  const lock = await getStateLock(c);

  // Resolve each winner's identity to a lock hash (the on-chain owner id).
  // The identity can arrive two ways and BOTH must work, or ownership is lost
  // on the next settlement:
  //   - a CKB address, for a player who joined this live session
  //   - a lock hash, for a board this server loaded back from a prior settlement
  const tiles: StateTile[] = [];
  for (const t of finalTiles) {
    let ownerLockHash: string | null = null;
    const id = t.ownerAddress;
    if (id) {
      if (/^0x[0-9a-fA-F]{64}$/.test(id)) {
        ownerLockHash = id.toLowerCase(); // already a lock hash — keep it
      } else {
        try {
          const addr = await ccc.Address.fromString(id, c);
          ownerLockHash = addr.script.hash();
        } catch {
          ownerLockHash = null; // unresolvable -> record as unclaimed rather than fail
        }
      }
    }
    tiles.push({
      iso: t.iso,
      ownerLockHash,
      nation: t.ownerNation,
      price: BigInt(Math.max(0, Math.round(t.price * 100_000_000))),
    });
  }

  const data = encodeBoardState({ ts: Date.now(), tiles });

  // Re-spend the previous state cell so settlements after the first are ~free.
  const previous = await findStateCell(c);
  // occupied = 8 (capacity) + lock(32 code_hash + 1 hash_type + args) + data
  const lockBytes = 32 + 1 + (lock.args.replace(/^0x/, "").length / 2);
  const neededCkb = BigInt(8 + lockBytes + data.length + 2);
  const capacity = ccc.fixedPointFrom(neededCkb.toString());

  const tx = ccc.Transaction.from({
    inputs: previous ? [{ previousOutput: previous.outPoint }] : [],
    outputs: [{ lock, capacity }],
    outputsData: [ccc.hexFrom(data)],
  });
  if (previous) {
    await tx.addCellDepsOfKnownScripts(c, ccc.KnownScript.AlwaysSuccess);
  }
  await tx.completeInputsByCapacity(signer);
  await tx.completeFeeBy(signer);
  const txHash = await signer.sendTransaction(tx);

  return { txHash, tiles: tiles.length, created: !previous };
}
