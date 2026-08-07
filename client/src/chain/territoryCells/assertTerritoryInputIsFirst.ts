import { ccc } from "@ckb-ccc/connector-react";

/** Safety check: the territory cell we're spending must be input 0 (contract requirement). */
export function assertTerritoryInputIsFirst(tx: ccc.Transaction, territoryOutPoint: ccc.OutPoint): void {
  const idx = tx.inputs.findIndex((input) => input.previousOutput.eq(territoryOutPoint));
  if (idx !== 0) throw new Error(`Territory input must be index 0 (got ${idx}). Rebuild the tx.`);
}
