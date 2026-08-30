import type { MutableRefObject } from "react";
import type { Tile } from "../../../types";
import type { GameSocket } from "../../../../net/gameSocket";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export interface UserConquerTileDeps {
  selectedHexId: string | null;
  wallet: number;
  myNationRef: MutableRefObject<string>;
  gridRef: MutableRefObject<Record<string, Tile>>;
  liveSessionActiveRef: MutableRefObject<boolean>;
  gameSocketRef: MutableRefObject<GameSocket | null>;
  getConquestCost: (tile: Tile) => number;
  executeConquest: (tile: Tile, buyerId: string, buyerNation: string) => void;
  showToast: ShowToastFn;
}
