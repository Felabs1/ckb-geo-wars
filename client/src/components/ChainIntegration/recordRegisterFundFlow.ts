import { ccc } from "@ckb-ccc/connector-react";
import type { Tile } from "../../game/types";
import { buildOnChainFlowsFromTx, createFundFlowRecord } from "../../chain";
import type { FundFlowRecord } from "../../game/fundFlowTypes";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";
import { computeNetFromWallet } from "./computeNetFromWallet";

interface RecordRegisterFundFlowArgs {
  client: ccc.Client;
  txHash: string;
  tile: Tile;
  refs: ChainIntegrationRefs;
  balanceBefore: bigint;
  balanceAfter: bigint;
  recordFundFlow: (record: FundFlowRecord) => void;
}

export async function recordRegisterFundFlow(args: RecordRegisterFundFlowArgs): Promise<void> {
  const onChain = await buildOnChainFlowsFromTx(args.client, args.txHash, {
    txKind: "register",
    userLockHash: args.refs.userLockHashRef.current,
    userAddress: args.refs.userAddressRef.current,
    netFromWallet: computeNetFromWallet(args.balanceBefore, args.balanceAfter),
  });
  args.recordFundFlow(createFundFlowRecord({ title: `Register · ${args.tile.name}`, txHash: args.txHash, transfers: onChain }));
}
