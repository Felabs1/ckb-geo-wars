import { useCallback } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { buildOnChainFlowsFromTx } from "../../chain";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";
import { computeNetFromWallet } from "./computeNetFromWallet";

interface AttachOnChainFlowsOpts {
  txKind: "register" | "conquer";
  sellerLockHash?: string | null;
}

interface AttachOnChainFlowsDeps {
  client: ccc.Client | undefined;
  refs: ChainIntegrationRefs;
  prependOnChainFundFlow: (params: { title: string; txHash: string; onChainTransfers: FundFlowTransfer[] }) => void;
}

export function useAttachOnChainFlows(deps: AttachOnChainFlowsDeps) {
  return useCallback(async (txHash: string, title: string, balanceBefore: bigint | null, balanceAfter: bigint | null, opts: AttachOnChainFlowsOpts) => {
    if (!deps.client) return;
    const netFromWallet = computeNetFromWallet(balanceBefore, balanceAfter);
    const onChain = await buildOnChainFlowsFromTx(deps.client, txHash, { ...opts, userLockHash: deps.refs.userLockHashRef.current, userAddress: deps.refs.userAddressRef.current, netFromWallet });
    if (onChain.length > 0) deps.prependOnChainFundFlow({ title, txHash, onChainTransfers: onChain });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.client, deps.prependOnChainFundFlow]);
}
