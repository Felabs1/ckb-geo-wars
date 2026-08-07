import type { MutableRefObject } from "react";
import type { Tile } from "../../../types";
import { chainDebug } from "../../../../chain";

export function requireSelectedTile(selectedHexId: string | null, gridRef: MutableRefObject<Record<string, Tile>>): Tile | null {
  if (!selectedHexId || !gridRef.current[selectedHexId]) {
    chainDebug.warn("UI", "register blocked — no selected tile");
    return null;
  }
  return gridRef.current[selectedHexId];
}
