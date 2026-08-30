import type {
  CitizenYieldRow,
  ConquestTxBreakdown,
  GridInitPayload,
  LastTributeEvent,
  Nation,
  SuperpowerScore,
  Tile,
  Toast,
  ToastType,
  TxLogEntry,
} from "../types";
import type { FundFlowRecord, FundFlowTransfer } from "../fundFlowTypes";
import type { SettledTile } from "../../chain/boardState";

export interface GameContextValue {
  wallet: number;
  totalYield: number;
  ownedValue: number;
  nations: Record<string, Nation>;
  grid: Record<string, Tile>;
  myNation: string;
  myNationColor: string;
  selectedHexId: string | null;
  topSuperpowers: string[];
  superpowerScores: SuperpowerScore[];
  citizenYieldRows: CitizenYieldRow[];
  lastTributeEvent: LastTributeEvent | null;
  lastConquestBreakdown: ConquestTxBreakdown | null;
  lastFundFlow: FundFlowRecord | null;
  protocolTreasury: number;
  seasonTimeRemaining: number;
  seasonProgress: number;
  isSimulating: boolean;
  chainPending: boolean;
  gridReady: boolean;
  txLog: TxLogEntry[];
  toasts: Toast[];
  tps: number;
  hasPledged: boolean;
  getListedPrice: (tile: Tile) => number;
  getConquestCost: (tile: Tile) => number;
  initGrid: (payload: GridInitPayload) => void;
  pledgeNation: (nationName: string, color: string) => void;
  switchNation: (nationName: string, color: string, fee: number) => boolean;
  selectTerritory: (id: string) => void;
  userConquerTile: () => void;
  recordFundFlow: (record: FundFlowRecord) => void;
  showChainToast: (message: string, type: ToastType) => void;
  logChainTx: (message: string, colorClass: string) => void;
  registerTileVisualUpdate: (fn: (tile: Tile, nations: Record<string, Nation>) => void) => void;
  syncAllTileVisuals: () => void;
  /** Live multiplayer session over the authoritative game server. */
  liveSessionActive: boolean;
  livePlayers: number;
  startLiveSession: (nation: string, address?: string) => void;
  endLiveSession: () => void;
  /** Trigger + result of the once-per-game on-chain settlement. */
  settleGame: () => void;
  settlementTx: string | null;
  /** Apply the board settled on CKB (cross-device sync). */
  applySettledBoard: (tiles: SettledTile[], myLockHash: string | null) => void;
}
