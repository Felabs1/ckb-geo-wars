import { formatShannonsAsCkb } from "../../chain/territoryData";

export function formatConquestCost(useChain: boolean, conquestCost: number | bigint): string {
  return useChain ? formatShannonsAsCkb(conquestCost as bigint) : `$${(conquestCost as number).toFixed(3)}`;
}
