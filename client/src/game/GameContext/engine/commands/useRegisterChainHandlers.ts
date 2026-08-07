import { useCallback } from "react";
import type { MutableRefObject } from "react";
import type { ChainHandlers } from "../../types";

export function useRegisterChainHandlers(chainHandlersRef: MutableRefObject<ChainHandlers | null>) {
  return useCallback((handlers: ChainHandlers | null) => {
    chainHandlersRef.current = handlers;
  }, [chainHandlersRef]);
}
