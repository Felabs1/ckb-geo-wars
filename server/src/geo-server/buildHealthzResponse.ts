import { settlementConfigured } from "../settlement/index.js";
import { getStateTypeArgs } from "../boardState/index.js";
import { board, clients, settlement } from "./state.js";

/** Pure assembler. This exact key set/order is deploy-critical: Render's health
 *  check and server/DEPLOY.md's "Verifying a deploy" section depend on it
 *  byte-for-byte — do not reorder or rename existing keys. New keys go last.
 *
 *  `stateTypeArgs` is published so a browser that has not pinned
 *  REACT_APP_GEO_STATE_TYPE_ARGS can still find the board cell. That path trusts
 *  this server to name the right cell; pinning is what makes it trustless. */
export function buildHealthzResponse(): Record<string, unknown> {
  return {
    ok: true,
    service: "geo-wars-game-server",
    players: clients.size,
    territories: board.size,
    settlementConfigured: settlementConfigured(),
    settledTx: settlement?.txHash ?? null,
    stateTypeArgs: getStateTypeArgs(),
  };
}
