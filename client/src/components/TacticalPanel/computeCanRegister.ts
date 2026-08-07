import { ccc } from "@ckb-ccc/connector-react";
import type { Tile } from "../../game/types";

export function computeCanRegister(tile: Tile | null, hasPledged: boolean, isSimulating: boolean, isOnChain: boolean, signer: ccc.Signer | undefined): boolean {
  return Boolean(tile && hasPledged && isSimulating && !isOnChain && signer);
}
