import { formatShannonsAsCkb } from "../../chain/territoryData";

export function formatListedPrice(useChain: boolean, listedPrice: number | bigint): string {
  return useChain ? formatShannonsAsCkb(listedPrice as bigint) : `$${(listedPrice as number).toFixed(3)}`;
}
