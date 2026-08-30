/**
 * Settle the Fiber session's round log onto CKB testnet.
 *
 * play on Fiber (fast)  ->  each conquest appends to the round log
 * (geo-server/roundLog/)  ->  game ends  ->  settleBoard REPLAYS that log
 * against the previously settled board (replay/) to derive the next one,
 * and writes it into ONE state cell on CKB. The settled board is never taken
 * as a live-board snapshot — it's provably the log replayed, which is what
 * lets anyone (verify/) check the settlement's arithmetic independently.
 * See boardState/index.ts for the cell/encoding rationale.
 *
 * The settlement re-spends the previous state cell, so only the first settlement
 * costs capacity; later ones are just transaction fees.
 *
 * Config (server env):
 *   GEO_SETTLE_KEY / GEO_SETTLE_KEY_FILE — funded testnet key (file accepts the
 *     fnn `exported-key` 128-hex = privkey(64)+chaincode(64); first 64 used).
 *   CKB_RPC_URL — default https://testnet.ckbapp.dev/
 *   GEO_PROTOCOL_LOCK — JSON {"codeHash","hashType","args"}; falls back to the
 *     settler's own lock if unset (see resolveProtocolLock.ts).
 */
export { settlementConfigured } from "./settlementConfigured.js";
export { explorerUrl } from "./explorerUrl.js";
export type { SettlementResult } from "./types.js";
export { readSettledBoard } from "./readSettledBoard.js";
export { settleBoard } from "./settleBoard.js";
