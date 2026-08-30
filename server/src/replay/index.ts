/**
 * Replays a round log against a previous board to deterministically derive
 * the next one — the same computation a Rust verifier will later run in the
 * VM. `verifyTransition` is the off-chain form of that check (plan item 19):
 * given a claimed settlement, prove its arithmetic follows from its own log.
 */
export type { RoundEntry } from "./RoundEntry.js";
export type { ReplayState } from "./ReplayState.js";
export { replayRound } from "./replayRound.js";
export { buildLedger } from "./buildLedger.js";
export { verifyTransition } from "./verifyTransition.js";
export type { VerifyResult } from "./VerifyResult.js";
export { encodeRoundLog } from "./encodeRoundLog.js";
export { decodeRoundLog } from "./decodeRoundLog.js";
export type { DecodedRoundLog } from "./DecodedRoundLog.js";
export { roundRoot } from "./roundRoot.js";
