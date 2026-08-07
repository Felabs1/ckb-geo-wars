import { BoardTile } from "./types.js";
import { board } from "./state.js";

export function boardSnapshot(): BoardTile[] {
  return Array.from(board.values());
}
