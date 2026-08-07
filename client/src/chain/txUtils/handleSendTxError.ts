import { chainDebug } from "../debugLog";
import { parseCkbTxError } from "./parseCkbTxError";

export function handleSendTxError(err: unknown, label: string): never {
  const parsed = parseCkbTxError(err);
  chainDebug.error("Tx", `sendGeoWarsTx(${label}) failed: ${parsed}`, err);
  throw new Error(parsed);
}
