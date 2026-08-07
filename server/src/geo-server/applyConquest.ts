import { BoardTile, ClientInfo } from "./types.js";
import { MULTIPLIER } from "./constants.js";
import { board } from "./state.js";

export function applyConquest(player: ClientInfo, iso: string, nation: string, listedPrice: number): BoardTile {
  const tile: BoardTile = { iso, ownerId: player.id, ownerNation: nation, price: listedPrice * MULTIPLIER };
  board.set(iso, tile);
  return tile;
}
