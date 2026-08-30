import { ccc } from "@ckb-ccc/core";
import { CKB_RPC_URL } from "./config.js";

/**
 * Shared by settlement (writes) and identity resolution (reads) — anything in
 * this process that needs to talk to CKB testnet uses this one factory.
 *
 * `ClientPublicTestnet` already unions `url` with its own built-in fallback
 * endpoints (ckb.dev / ckbapp.dev, ws first when available), so a transient
 * outage on CKB_RPC_URL alone doesn't take reads down — no need to hand-roll
 * a second fallback list on top of it.
 */
export function client(): ccc.Client {
  return new ccc.ClientPublicTestnet({ url: CKB_RPC_URL });
}
