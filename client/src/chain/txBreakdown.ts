import { ccc } from "@ckb-ccc/connector-react";
import type { FundFlowTransfer } from "../game/fundFlowTypes";
import { buildGeoWarsTypeScript } from "./geoWarsScript";
import { mergeOnChainFeeFlow, parseOnChainTxOutputs } from "./fundFlows";
import { chainDebug } from "./debugLog";

export interface ParsedTxOutputs {
  outputs: Array<{
    capacity: bigint;
    lockHash: string;
    hasGeoWarsType: boolean;
  }>;
}

export async function fetchParsedTxOutputs(
  client: ccc.Client,
  txHash: string
): Promise<ParsedTxOutputs | null> {
  chainDebug.step("Tx", "fetchParsedTxOutputs", { txHash });
  const res = await client.getTransaction(txHash);
  if (!res?.transaction) {
    chainDebug.warn("Tx", "transaction not found", { txHash });
    return null;
  }

  const typeScript = buildGeoWarsTypeScript(0, 0);
  const outputs = res.transaction.outputs.map((output) => {
    const lockHash = output.lock.hash();
    const hasGeoWarsType = Boolean(output.type?.eq(typeScript));
    return {
      capacity: output.capacity,
      lockHash: typeof lockHash === "string" ? lockHash : String(lockHash),
      hasGeoWarsType,
    };
  });

  return { outputs };
}

export async function buildOnChainFlowsFromTx(
  client: ccc.Client,
  txHash: string,
  params: {
    txKind: "register" | "conquer";
    userLockHash: string | null;
    userAddress?: string | null;
    sellerLockHash?: string | null;
    netFromWallet?: bigint | null;
  }
): Promise<FundFlowTransfer[]> {
  const parsed = await fetchParsedTxOutputs(client, txHash);
  if (!parsed) return [];

  let flows = parseOnChainTxOutputs(parsed.outputs, {
    txKind: params.txKind,
    userLockHash: params.userLockHash,
    userAddress: params.userAddress,
    sellerLockHash: params.sellerLockHash,
  });

  if (
    params.netFromWallet != null &&
    params.netFromWallet > 0n &&
    params.userLockHash
  ) {
    const allocated = flows.reduce((sum, f) => {
      if (f.kind !== "on-chain") return sum;
      if (f.from.label.includes("Your JoyID")) return sum + f.amountShannons;
      return sum;
    }, 0n);

    flows = mergeOnChainFeeFlow(flows, {
      userLockHash: params.userLockHash,
      userAddress: params.userAddress,
      netFromWallet: params.netFromWallet,
      alreadyAllocated: allocated,
    });
  }

  return flows;
}
