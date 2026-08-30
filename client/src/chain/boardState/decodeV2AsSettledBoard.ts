import { SettledBoard } from "./types";
import { decodeBoardStateV2 } from "./v2";

export function decodeV2AsSettledBoard(bytes: Uint8Array): SettledBoard | null {
  try {
    return decodeBoardStateV2(bytes);
  } catch {
    return null;
  }
}
