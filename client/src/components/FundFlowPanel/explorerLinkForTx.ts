import { TESTNET_EXPLORER_TX } from "../../chain/config";

export function explorerLinkForTx(txHash: string): string {
  return TESTNET_EXPLORER_TX(txHash);
}
