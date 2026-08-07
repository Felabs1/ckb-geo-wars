import type { MutableRefObject } from "react";
import { chainDebug } from "../../../../chain";

export function isSupersededBySettledBoard(countryIso: string, settledIsosRef: MutableRefObject<Set<string>>): boolean {
  if (!settledIsosRef.current.has(countryIso)) return false;
  chainDebug.step("Grid", `skip ${countryIso} — superseded by settled board`);
  return true;
}
