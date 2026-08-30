import type { Tile } from "../../../types";
import type { UserConquerTileDeps } from "./UserConquerTileDeps";
import { conquerViaLiveSession } from "./conquerViaLiveSession";
import { conquerViaDemoEconomy } from "./conquerViaDemoEconomy";

/** Two mutually-exclusive payment paths, in precedence order: a live Fiber
 *  session (real money, server-quoted price), else the demo economy (sandbox,
 *  client-estimated price — there's no server to quote against). */
export function dispatchConquest(tile: Tile, deps: UserConquerTileDeps): void {
  if (deps.liveSessionActiveRef.current && deps.gameSocketRef.current) {
    void conquerViaLiveSession(tile, deps.myNationRef.current, deps.gameSocketRef.current, deps.showToast);
    return;
  }
  const cost = deps.getConquestCost(tile);
  conquerViaDemoEconomy(tile, deps.wallet, cost, deps.myNationRef.current, deps.executeConquest, deps.showToast);
}
