import type { MutableRefObject } from "react";
import type { ChainHandlers } from "../../types";
import { chainDebug } from "../../../../chain";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

export function requireChainHandlers(chainHandlersRef: MutableRefObject<ChainHandlers | null>, showToast: ShowToastFn): ChainHandlers | null {
  if (chainHandlersRef.current) return chainHandlersRef.current;
  chainDebug.warn("UI", "register blocked — no chain handlers");
  showToast("Connect JoyID and enable testnet mode", "error");
  return null;
}
