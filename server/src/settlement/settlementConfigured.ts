import { SETTLE_KEY } from "./settleKey.js";

export function settlementConfigured(): boolean {
  return SETTLE_KEY !== null;
}
