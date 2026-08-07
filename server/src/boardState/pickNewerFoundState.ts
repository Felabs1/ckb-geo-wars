import { FoundStateCell } from "./types.js";

export function pickNewerFoundState(best: FoundStateCell | null, candidate: FoundStateCell | null): FoundStateCell | null {
  if (!candidate) return best;
  if (!best || candidate.state.ts > best.state.ts) return candidate;
  return best;
}
