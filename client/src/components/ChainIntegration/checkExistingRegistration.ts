import { ccc } from "@ckb-ccc/connector-react";
import type { Tile } from "../../game/types";
import { chainDebug, fetchLiveTerritoryByIso } from "../../chain";

type SyncFromChainFn = (reason?: string) => Promise<void>;

export async function checkExistingRegistration(client: ccc.Client, tile: Tile, syncFromChain: SyncFromChainFn): Promise<void> {
  const existing = await fetchLiveTerritoryByIso(client, tile.id);
  if (!existing) return;
  chainDebug.warn("Register", "already on chain — syncing UI", existing);
  await syncFromChain("register-duplicate-check");
  throw new Error(`${tile.name} is already registered on chain`);
}
