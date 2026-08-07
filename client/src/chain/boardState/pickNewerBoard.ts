import { SettledBoard } from "./types";

export function pickNewerBoard(best: SettledBoard | null, candidate: SettledBoard | null): SettledBoard | null {
  if (!candidate) return best;
  if (!best || candidate.ts > best.ts) return candidate;
  return best;
}
