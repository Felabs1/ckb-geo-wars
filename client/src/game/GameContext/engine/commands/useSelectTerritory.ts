import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile } from "../../../types";

export function useSelectTerritory(gridRef: MutableRefObject<Record<string, Tile>>, setSelectedHexId: Dispatch<SetStateAction<string | null>>) {
  return useCallback((id: string) => {
    if (!gridRef.current[id]) return;
    setSelectedHexId(id);
  }, [gridRef, setSelectedHexId]);
}
