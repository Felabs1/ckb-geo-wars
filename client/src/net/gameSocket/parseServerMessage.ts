import { ServerTile } from "./types";

export interface RawServerMessage {
  t?: string;
  id?: string;
  tiles?: ServerTile[];
  tile?: ServerTile;
  buyerId?: string;
  prevOwnerId?: string;
  prevOwnerNation?: string;
  listedPrice?: number;
  count?: number;
  iso?: string;
  reason?: string;
  txHash?: string;
  url?: string;
  message?: string;
}

export function parseServerMessage(raw: unknown): RawServerMessage | null {
  try {
    return JSON.parse(String(raw)) as RawServerMessage;
  } catch {
    return null;
  }
}
