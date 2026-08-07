import { useEffect } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation } from "../../../types";

type ApplySuperpowersFn = (grid: Record<string, Tile>, nations: Record<string, Nation>) => void;

export function useIsSimulatingSyncEffect(isSimulating: boolean, gridRef: MutableRefObject<Record<string, Tile>>, nationsRef: MutableRefObject<Record<string, Nation>>, setGrid: Dispatch<SetStateAction<Record<string, Tile>>>, applySuperpowers: ApplySuperpowersFn): void {
  useEffect(() => {
    if (isSimulating) return;
    setGrid({ ...gridRef.current });
    applySuperpowers(gridRef.current, nationsRef.current);
  }, [isSimulating, applySuperpowers, gridRef, nationsRef, setGrid]);
}
