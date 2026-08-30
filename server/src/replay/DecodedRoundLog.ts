import { RoundEntry } from "./RoundEntry.js";

export interface DecodedRoundLog {
  seasonId: number;
  epoch: number;
  entries: RoundEntry[];
}
