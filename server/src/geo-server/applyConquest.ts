import { BoardTile, ClientInfo } from "./types.js";
import { conquestPrice, priceToShannons, shannonsToPrice } from "../economy/index.js";
import { board } from "./state.js";

/**
 * Prices through the exact same bigint path a replay uses (see
 * replay/chargeConquest.ts), converting back to a float only for display —
 * a plain `listedPrice * 1.2` here could drift by a shannon from what
 * replay recomputes, and that drift would compound across a chain of
 * conquests on the same tile within one round.
 */
export function applyConquest(player: ClientInfo, iso: string, nation: string, listedPrice: number): BoardTile {
  const price = shannonsToPrice(conquestPrice(priceToShannons(listedPrice)));
  const tile: BoardTile = { iso, ownerId: player.id, ownerNation: nation, price, ownerLock: player.lock };
  board.set(iso, tile);
  return tile;
}
