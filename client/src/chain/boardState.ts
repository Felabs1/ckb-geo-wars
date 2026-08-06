/**
 * Read the settled board state from CKB.
 *
 * When a Fiber session ends, the game server writes the whole final board into a
 * single state cell on CKB testnet (see server/src/boardState.ts). This module is
 * the browser half: it finds that cell and decodes it, so opening the app on ANY
 * device shows the same settled board — the chain is the source of truth between
 * sessions.
 *
 * The cell lives at a deterministic lock (AlwaysSuccess + fixed args), so there
 * is nothing to configure: server and client derive the identical script.
 *
 * Encoding must stay in sync with server/src/boardState.ts.
 */
import { ccc } from "@ckb-ccc/connector-react";

export const STATE_LOCK_ARGS = "0x47454f5753543031"; // "GEOWST01"
const MAGIC = [0x47, 0x45, 0x4f, 0x57]; // "GEOW"
const VERSION = 1;
const NONE = 0xff;

export interface SettledTile {
  iso: string;
  /** Owner's lock hash (0x…, 32 bytes), or null when unclaimed. */
  ownerLockHash: string | null;
  nation: string;
  /** Price in shannons. */
  price: bigint;
}

export interface SettledBoard {
  ts: number;
  tiles: SettledTile[];
}

function bytesToHex(b: Uint8Array): string {
  return `0x${Array.from(b)
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("")}`;
}

export function decodeSettledBoard(bytes: Uint8Array): SettledBoard | null {
  try {
    if (bytes.length < 13) return null;
    for (let i = 0; i < 4; i++) if (bytes[i] !== MAGIC[i]) return null;
    if (bytes[4] !== VERSION) return null;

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

    const tiles: SettledTile[] = [];
    for (let i = 0; i < tileCount; i++) {
      const iso = new TextDecoder()
        .decode(bytes.slice(p, p + 2))
        .trim()
        .toUpperCase();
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

/**
 * Fetch the latest settled board from CKB. Returns null when nothing has been
 * settled yet (fresh chain / first game).
 */
export async function fetchSettledBoard(
  client: ccc.Client
): Promise<SettledBoard | null> {
  const lock = await ccc.Script.fromKnownScript(
    client,
    ccc.KnownScript.AlwaysSuccess,
    STATE_LOCK_ARGS
  );
  let best: SettledBoard | null = null;
  for await (const cell of client.findCells({
    script: lock,
    scriptType: "lock",
    scriptSearchMode: "exact",
    withData: true,
  })) {
    const state = decodeSettledBoard(ccc.bytesFrom(cell.outputData));
    if (!state) continue;
    if (!best || state.ts > best.ts) best = state;
  }
  return best;
}
