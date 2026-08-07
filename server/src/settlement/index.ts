/**
 * Phase 3 — settle the Fiber session's final board onto CKB testnet.
 *
 * play on Fiber (fast)  ->  game ends  ->  the WHOLE final board is written into
 * ONE state cell on CKB  ->  any device reads that cell and syncs to the same
 * board. See boardState/index.ts for the cell/encoding rationale.
 *
 * The settlement re-spends the previous state cell, so only the first settlement
 * costs capacity; later ones are just transaction fees.
 *
 * Config (server env):
 *   GEO_SETTLE_KEY / GEO_SETTLE_KEY_FILE — funded testnet key (file accepts the
 *     fnn `exported-key` 128-hex = privkey(64)+chaincode(64); first 64 used).
 *   CKB_RPC_URL — default https://testnet.ckbapp.dev/
 */
export { settlementConfigured } from "./settlementConfigured.js";
export { explorerUrl } from "./explorerUrl.js";
export type { FinalTile, SettlementResult } from "./types.js";
export { readSettledBoard } from "./readSettledBoard.js";
export { settleBoard } from "./settleBoard.js";
