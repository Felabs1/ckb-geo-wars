/**
 * The real, live economy — bigint shannons throughout, faithfully ported
 * from the client's demo economy (game/economy/, game/tribute/) but with
 * "citizens" replaced by real tile-owning locks (see ownersEligibleFor.ts)
 * and topHotspots given a deterministic tie-break it never had client-side.
 * This is what replay/ actually runs; the demo economy stays float/sandbox
 * and never touches this module.
 */
export * from "./constants.js";
export { conquestPrice } from "./conquestPrice.js";
export { protocolFee } from "./protocolFee.js";
export { tributePool } from "./tributePool.js";
export { sellerPayout } from "./sellerPayout.js";
export { kingmakerBonus } from "./kingmakerBonus.js";
export { effectiveListedPrice } from "./effectiveListedPrice.js";
export { nationScores } from "./nationScores.js";
export type { ScoredTile } from "./nationScores.js";
export { topHotspots } from "./topHotspots.js";
export { lockHashKey } from "./lockHashKey.js";
export { ownersEligibleFor } from "./ownersEligibleFor.js";
export type { EligibleOwner } from "./EligibleOwner.js";
export { ownerShares } from "./ownerShares.js";
export type { OwnerShare } from "./OwnerShare.js";
export { tributeSplit } from "./tributeSplit.js";
export { priceToShannons } from "./priceToShannons.js";
export { shannonsToPrice } from "./shannonsToPrice.js";
