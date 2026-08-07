import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile } from "../../../types";
import type { ChainHandlers } from "../../types";
import { chainDebug } from "../../../../chain";
import { requireRegistrableTile } from "./requireRegistrableTile";
import { performTerritoryRegistration } from "./performTerritoryRegistration";

type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;

interface RegisterTerritoryOnChainDeps {
  selectedHexId: string | null;
  isSimulating: boolean;
  gridRef: MutableRefObject<Record<string, Tile>>;
  chainHandlersRef: MutableRefObject<ChainHandlers | null>;
  setChainPending: Dispatch<SetStateAction<boolean>>;
  showToast: ShowToastFn;
}

export function useRegisterTerritoryOnChain(deps: RegisterTerritoryOnChainDeps) {
  return useCallback(() => {
    chainDebug.step("UI", "registerTerritoryOnChain click", { selectedHexId: deps.selectedHexId, isSimulating: deps.isSimulating, hasHandlers: Boolean(deps.chainHandlersRef.current) });
    const registrable = requireRegistrableTile(deps.selectedHexId, deps.gridRef, deps.chainHandlersRef, deps.showToast);
    if (!registrable) return;
    deps.setChainPending(true);
    void performTerritoryRegistration(registrable.tile, deps.selectedHexId!, deps.gridRef, registrable.handlers, deps.showToast, deps.setChainPending);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.selectedHexId, deps.showToast, deps.isSimulating]);
}
