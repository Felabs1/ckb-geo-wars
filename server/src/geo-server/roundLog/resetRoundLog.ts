import { entries } from "./state.js";

export function resetRoundLog(): void {
  entries.length = 0;
}
