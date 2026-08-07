import { chainDebug } from "../../../../chain";

export function checkNationsLoaded(nationNames: string[]): boolean {
  if (nationNames.length > 0) return true;
  chainDebug.warn("Grid", "applyChainSnapshots skipped — map nations not loaded yet (wait for map init)");
  return false;
}
