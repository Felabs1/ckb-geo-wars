import { board } from "./state.js";
export function boardSnapshot() {
    return Array.from(board.values());
}
