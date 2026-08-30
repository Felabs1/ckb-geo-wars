import type { RoundEntry } from "../../replay/index.js";
import { entries } from "./state.js";

export function appendEntry(entry: RoundEntry): void {
  entries.push(entry);
}
