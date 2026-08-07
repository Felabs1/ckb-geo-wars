import { useRef } from "react";
import type { Tile } from "../../../types";

export function useGridRefs() {
  const gridRef = useRef<Record<string, Tile>>({});
  const initialGridRef = useRef<Record<string, Tile>>({});
  const gridReadyRef = useRef(false);
  return { gridRef, initialGridRef, gridReadyRef };
}
