import { useMemo } from "react";
import { buildRegisterOnChainFlows } from "../../chain";
import type { Tile, Nation } from "../../game/types";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import { computeConquestPreviewContext } from "./computeConquestPreviewContext";
import { computeConquestPreviewFlows } from "./computeConquestPreviewFlows";

interface PreviewTransfersDeps {
  tile: Tile | null; userLockHash: string | null; userAddress: string | null;
  fundFlowAction: "conquer" | "register" | null; nations: Record<string, Nation>;
  grid: Record<string, Tile>; myNation: string;
}

export function usePreviewTransfers(deps: PreviewTransfersDeps): FundFlowTransfer[] {
  return useMemo(() => {
    if (!deps.tile || !deps.userLockHash || !deps.fundFlowAction) return [];
    if (deps.fundFlowAction === "register") return buildRegisterOnChainFlows({ userLockHash: deps.userLockHash, userAddress: deps.userAddress });
    if (!deps.tile.chain) return [];
    const ctx = computeConquestPreviewContext(deps.tile, deps.nations, deps.grid, deps.myNation);
    return computeConquestPreviewFlows({ userLockHash: deps.userLockHash, userAddress: deps.userAddress, sellerLock: ctx.sellerLock, wasUnclaimed: ctx.wasUnclaimed, listedShannons: ctx.listedShannons, tributeRecipients: ctx.tributeRecipients });
  }, [deps.tile, deps.userLockHash, deps.userAddress, deps.fundFlowAction, deps.nations, deps.grid, deps.myNation]);
}
