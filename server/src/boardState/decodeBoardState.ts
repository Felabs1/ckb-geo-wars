import { BoardState } from "./types.js";
import { LockRef } from "../identity/index.js";
import { readVersion } from "./readVersion.js";
import { STATE_VERSION_V1, STATE_VERSION_V2, decodeBoardStateV2, upconvertV1 } from "./v2/index.js";
import { decodeBoardStateV1 } from "./decodeBoardStateV1.js";

/** Used only when decoding a v1 cell with no better protocol lock to hand —
 *  harmless, since nothing in this read-only migration path consumes it; a
 *  real settlement always resolves its own (see
 *  settlement/resolveProtocolLock.ts). */
const PLACEHOLDER_PROTOCOL_LOCK: LockRef = { codeHash: `0x${"00".repeat(32)}`, hashType: "type", args: "0x" };

/**
 * Version dispatcher — must stay in sync with client/src/chain/boardState/.
 * v2 decodes directly; v1 decodes then upconverts (see v2/upconvertV1.ts),
 * since nothing encodes v1 any more — it's a read-only migration path.
 */
export function decodeBoardState(bytes: Uint8Array, protocolLock: LockRef = PLACEHOLDER_PROTOCOL_LOCK): BoardState | null {
  const version = readVersion(bytes);
  if (version === STATE_VERSION_V2) {
    try {
      return decodeBoardStateV2(bytes);
    } catch {
      return null;
    }
  }
  if (version === STATE_VERSION_V1) {
    const v1 = decodeBoardStateV1(bytes);
    return v1 ? upconvertV1(v1, protocolLock) : null;
  }
  return null;
}
