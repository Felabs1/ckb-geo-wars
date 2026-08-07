import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile } from "../../../types";
import type { ChainHandlers } from "../../types";
import type { GameSocket } from "../../../../net/gameSocket";
import { chainDebug } from "../../../../chain";
import { guardPledgeAndSelection } from "./guardPledgeAndSelection";
import { conquerViaLiveSession } from "./conquerViaLiveSession";
import { conquerViaChainHandlers } from "./conquerViaChainHandlers";
import { conquerViaDemoEconomy } from "./conquerViaDemoEconomy";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type GetConquestCostFn = (tile: Tile) => number;
type ExecuteConquestFn = (tile: Tile, buyerId: string, buyerNation: string) => void;
type ApplyLocalChainConquestFn = (tileId: string, homeNation: string, userLockHash: string, listedPriceShannons: bigint) => void;

interface UserConquerTileDeps {
  selectedHexId: string | null;
  isSimulating: boolean;
  wallet: number;
  myNationRef: MutableRefObject<string>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  liveSessionActiveRef: MutableRefObject<boolean>;
  gameSocketRef: MutableRefObject<GameSocket | null>;
  chainHandlersRef: MutableRefObject<ChainHandlers | null>;
  setChainPending: Dispatch<SetStateAction<boolean>>;
  getConquestCost: GetConquestCostFn;
  executeConquest: ExecuteConquestFn;
  applyLocalChainConquest: ApplyLocalChainConquestFn;
  showToast: ShowToastFn;
}

/**
 * Bounded exception (see refactor plan): three mutually-exclusive payment
 * paths (live session -> testnet/chain-handlers -> demo economy) whose
 * precedence order must not change.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function useUserConquerTile(deps: UserConquerTileDeps) {
  // eslint-disable-next-line max-lines-per-function -- documented bounded exception above
  return useCallback(() => {
    chainDebug.step("UI", "userConquerTile click", { selectedHexId: deps.selectedHexId, isSimulating: deps.isSimulating, hasHandlers: Boolean(deps.chainHandlersRef.current), myNation: deps.myNationRef.current });
    const tile = guardPledgeAndSelection(deps.myNationRef, deps.selectedHexId, deps.gridRef, deps.showToast);
    if (!tile) return;

    if (deps.liveSessionActiveRef.current && deps.gameSocketRef.current) {
      void conquerViaLiveSession(tile, deps.myNationRef.current, deps.gameSocketRef.current, deps.getConquestCost(tile), deps.showToast);
      return;
    }

    if (deps.isSimulating && deps.chainHandlersRef.current) {
      void conquerViaChainHandlers(tile, deps.myNationRef.current, deps.chainHandlersRef.current, deps.applyLocalChainConquest, deps.showToast, deps.setChainPending);
      return;
    }

    if (deps.isSimulating && !deps.chainHandlersRef.current) {
      chainDebug.warn("UI", "conquer blocked — testnet on but chain handlers not registered");
    }

    conquerViaDemoEconomy(tile, deps.wallet, deps.getConquestCost(tile), deps.myNationRef.current, deps.executeConquest, deps.showToast);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.selectedHexId, deps.wallet, deps.executeConquest, deps.showToast, deps.getConquestCost, deps.isSimulating, deps.applyLocalChainConquest]);
}
