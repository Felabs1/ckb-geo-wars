import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../../chain";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";

export function checkCanStartSync(client: ccc.Client | undefined, refs: ChainIntegrationRefs, reason: string): client is ccc.Client {
  if (!client) { chainDebug.warn("Sync", `skipped (${reason}) — no client`); return false; }
  if (refs.syncingRef.current) { chainDebug.warn("Sync", `skipped (${reason}) — sync already in progress`); return false; }
  return true;
}
