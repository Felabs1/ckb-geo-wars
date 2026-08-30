import { SettledBoard } from "./types";
import { readVersion } from "./readVersion";
import { STATE_VERSION_V1, STATE_VERSION_V2 } from "./v2";
import { decodeV1AsSettledBoard } from "./decodeV1AsSettledBoard";
import { decodeV2AsSettledBoard } from "./decodeV2AsSettledBoard";

/** Version dispatcher — must stay in sync with server/src/boardState/. */
export function decodeSettledBoard(bytes: Uint8Array): SettledBoard | null {
  const version = readVersion(bytes);
  if (version === STATE_VERSION_V2) return decodeV2AsSettledBoard(bytes);
  if (version === STATE_VERSION_V1) return decodeV1AsSettledBoard(bytes);
  return null;
}
