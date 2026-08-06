/**
 * Geo-Wars settled board state — the on-chain record of a finished Fiber session.
 *
 * THE MODEL
 *   play on Fiber (fast, off-chain)  ->  game ends  ->  the WHOLE final board is
 *   written into ONE cell on CKB testnet  ->  any device reading that cell sees
 *   the same board. That cell is the game's settled state.
 *
 * WHY ONE CELL (not one cell per territory)
 *   Each territory cell locks ~610 CKB and the deployed type script only accepts
 *   "conquest-shaped" updates (owner must change, price must be exactly old*1.2,
 *   cell must already exist). That makes a per-territory settlement both very
 *   expensive and unable to express an arbitrary final board. One state cell can
 *   hold the entire board, always succeeds, and is re-spent on each settlement so
 *   only the first one costs capacity (later ones are just fees).
 *
 * WHERE IT LIVES (deterministic, no config)
 *   lock = AlwaysSuccess with fixed args (STATE_LOCK_ARGS), no type script. Both
 *   the server and the browser derive the exact same lock and can find the cell
 *   with a single indexer query — no address to configure or share.
 *
 * ENCODING (v1, compact binary — CKB charges ~1 CKB per byte)
 *   "GEOW" | ver u8 | ts u64le | nationCount u8 (len u8 + utf8)*
 *          | ownerCount u8 (32B lock hash)*
 *          | tileCount u16le ( iso 2B | ownerIdx u8 | nationIdx u8 | price u64le )*
 *   index 0xFF means "none" (unclaimed owner / nation).
 *   Keep in sync with client/src/chain/boardState.ts.
 */
import { ccc } from "@ckb-ccc/core";

/** Fixed args so the state cell always lives at one deterministic lock. */
export const STATE_LOCK_ARGS = "0x47454f5753543031"; // "GEOWST01"

export const STATE_MAGIC = [0x47, 0x45, 0x4f, 0x57]; // "GEOW"
export const STATE_VERSION = 1;
const NONE = 0xff;

export interface StateTile {
  iso: string;
  /** Owner's lock hash (0x…, 32 bytes), or null when unclaimed. */
  ownerLockHash: string | null;
  nation: string;
  /** Price in shannons. */
  price: bigint;
}

export interface BoardState {
  ts: number;
  tiles: StateTile[];
}

export async function getStateLock(client: ccc.Client): Promise<ccc.Script> {
  return ccc.Script.fromKnownScript(
    client,
    ccc.KnownScript.AlwaysSuccess,
    STATE_LOCK_ARGS
  );
}

function hexToBytes(hex: string): Uint8Array {
  const h = hex.replace(/^0x/, "");
  const out = new Uint8Array(h.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function bytesToHex(b: Uint8Array): string {
  return `0x${Array.from(b)
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("")}`;
}

export function encodeBoardState(state: BoardState): Uint8Array {
  // Build the owner + nation dictionaries so each tile costs only 12 bytes.
  const owners: string[] = [];
  const nations: string[] = [];
  for (const t of state.tiles) {
    if (t.ownerLockHash && !owners.includes(t.ownerLockHash)) owners.push(t.ownerLockHash);
    if (t.nation && t.nation !== "Unclaimed" && !nations.includes(t.nation)) {
      nations.push(t.nation);
    }
  }
  if (owners.length >= NONE) throw new Error("too many distinct owners to encode");
  if (nations.length >= NONE) throw new Error("too many distinct nations to encode");

  const parts: number[] = [];
  parts.push(...STATE_MAGIC, STATE_VERSION);

  const ts = new Uint8Array(8);
  new DataView(ts.buffer).setBigUint64(0, BigInt(state.ts), true);
  parts.push(...ts);

  parts.push(nations.length);
  for (const n of nations) {
    const bytes = new TextEncoder().encode(n).slice(0, 255);
    parts.push(bytes.length, ...bytes);
  }

  parts.push(owners.length);
  for (const o of owners) parts.push(...hexToBytes(o));

  const count = new Uint8Array(2);
  new DataView(count.buffer).setUint16(0, state.tiles.length, true);
  parts.push(...count);

  for (const t of state.tiles) {
    const iso = new TextEncoder().encode(t.iso.toUpperCase().padEnd(2, " ").slice(0, 2));
    parts.push(iso[0], iso[1]);
    parts.push(t.ownerLockHash ? owners.indexOf(t.ownerLockHash) : NONE);
    parts.push(t.nation && t.nation !== "Unclaimed" ? nations.indexOf(t.nation) : NONE);
    const price = new Uint8Array(8);
    new DataView(price.buffer).setBigUint64(0, t.price, true);
    parts.push(...price);
  }

  return new Uint8Array(parts);
}

export function decodeBoardState(bytes: Uint8Array): BoardState | null {
  try {
    if (bytes.length < 13) return null;
    for (let i = 0; i < 4; i++) if (bytes[i] !== STATE_MAGIC[i]) return null;
    if (bytes[4] !== STATE_VERSION) return null;

    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let p = 5;
    const ts = Number(view.getBigUint64(p, true));
    p += 8;

    const nationCount = bytes[p++];
    const nations: string[] = [];
    for (let i = 0; i < nationCount; i++) {
      const len = bytes[p++];
      nations.push(new TextDecoder().decode(bytes.slice(p, p + len)));
      p += len;
    }

    const ownerCount = bytes[p++];
    const owners: string[] = [];
    for (let i = 0; i < ownerCount; i++) {
      owners.push(bytesToHex(bytes.slice(p, p + 32)));
      p += 32;
    }

    const tileCount = view.getUint16(p, true);
    p += 2;

    const tiles: StateTile[] = [];
    for (let i = 0; i < tileCount; i++) {
      const iso = new TextDecoder().decode(bytes.slice(p, p + 2)).trim().toUpperCase();
      p += 2;
      const ownerIdx = bytes[p++];
      const nationIdx = bytes[p++];
      const price = view.getBigUint64(p, true);
      p += 8;
      tiles.push({
        iso,
        ownerLockHash: ownerIdx === NONE ? null : owners[ownerIdx] ?? null,
        nation: nationIdx === NONE ? "Unclaimed" : nations[nationIdx] ?? "Unclaimed",
        price,
      });
    }
    return { ts, tiles };
  } catch {
    return null;
  }
}

export interface FoundStateCell {
  outPoint: ccc.OutPoint;
  capacity: bigint;
  state: BoardState;
}

/** Find the current settled-state cell (newest valid one), if any. */
export async function findStateCell(
  client: ccc.Client
): Promise<FoundStateCell | null> {
  const lock = await getStateLock(client);
  let best: FoundStateCell | null = null;
  for await (const cell of client.findCells({
    script: lock,
    scriptType: "lock",
    scriptSearchMode: "exact",
    withData: true,
  })) {
    const state = decodeBoardState(ccc.bytesFrom(cell.outputData));
    if (!state) continue;
    if (!best || state.ts > best.state.ts) {
      best = {
        outPoint: cell.outPoint,
        capacity: cell.cellOutput.capacity,
        state,
      };
    }
  }
  return best;
}
