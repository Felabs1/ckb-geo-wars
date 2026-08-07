import { EXPLORER } from "./config.js";
export function explorerUrl(txHash) {
    return EXPLORER + txHash;
}
