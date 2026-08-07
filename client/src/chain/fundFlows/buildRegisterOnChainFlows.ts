import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { GEO_WARS_SCRIPT, MIN_CELL_CAPACITY } from "../config";
import { walletForLock, territoryCellWallet } from "../walletLabels";
import { transfer } from "./transfer";

export interface BuildRegisterOnChainFlowsParams {
  userLockHash: string;
  userAddress?: string | null;
  cellCapacity?: bigint;
}

export function buildRegisterOnChainFlows(params: BuildRegisterOnChainFlowsParams): FundFlowTransfer[] {
  const buyer = walletForLock(params.userLockHash, { userLockHash: params.userLockHash, userAddress: params.userAddress });
  const territory = territoryCellWallet(GEO_WARS_SCRIPT.codeHash);
  const cap = params.cellCapacity ?? MIN_CELL_CAPACITY;
  return [transfer(buyer, territory, cap, "on-chain", "Locked in new territory cell (~61 CKB minimum occupancy)")];
}
