import { EXPLORER } from "./config.js";

export function explorerUrl(txHash: string): string {
  return EXPLORER + txHash;
}
