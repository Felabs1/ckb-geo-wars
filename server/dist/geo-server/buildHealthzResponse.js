import { settlementConfigured } from "../settlement/index.js";
import { board, clients, settlement } from "./state.js";
/** Pure assembler. This exact key set/order is deploy-critical: Render's health
 *  check and server/DEPLOY.md's "Verifying a deploy" section depend on it
 *  byte-for-byte — do not reorder or rename keys. */
export function buildHealthzResponse() {
    return {
        ok: true,
        service: "geo-wars-game-server",
        players: clients.size,
        territories: board.size,
        settlementConfigured: settlementConfigured(),
        settledTx: settlement?.txHash ?? null,
    };
}
