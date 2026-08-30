import { ReplayState } from "./ReplayState.js";
import { nationScores, topHotspots, HOTSPOT_COUNT } from "../economy/index.js";

export function computeHotspots(state: ReplayState): string[] {
  return topHotspots(nationScores(state.tiles), HOTSPOT_COUNT);
}
