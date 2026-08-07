import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { ParseOnChainTxOutputsParams } from "./ParseOnChainTxOutputsParams";
import { buildTerritoryRefs } from "./buildTerritoryRefs";
import { pushTerritoryOutputFlow } from "./pushTerritoryOutputFlow";
import { pushLiquidationFlow } from "./pushLiquidationFlow";

export interface ChainTxOutput {
  capacity: bigint;
  lockHash: string;
  hasGeoWarsType: boolean;
}

export function parseOnChainTxOutputs(outputs: ChainTxOutput[], params: ParseOnChainTxOutputsParams): FundFlowTransfer[] {
  const flows: FundFlowTransfer[] = [];
  const { territory, recycledTerritory } = buildTerritoryRefs();
  outputs.forEach((out) => {
    if (out.hasGeoWarsType) return pushTerritoryOutputFlow(flows, out, territory, recycledTerritory, params);
    pushLiquidationFlow(flows, out, params);
  });
  return flows;
}
