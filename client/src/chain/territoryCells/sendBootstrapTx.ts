import { ccc } from "@ckb-ccc/connector-react";
import { MIN_CELL_CAPACITY } from "../config";
import { newGeoWarsTransaction } from "../geoWarsScript";
import { assertSufficientCkb, sendGeoWarsTx } from "../txUtils";
import { BootstrapOutput } from "./buildBootstrapOutput";
import { resolvePayerLock } from "./resolvePayerLock";

export async function sendBootstrapTx(signer: ccc.Signer, output: BootstrapOutput): Promise<string> {
  const tx = newGeoWarsTransaction();
  tx.addOutput({ capacity: MIN_CELL_CAPACITY, lock: output.territoryLock, type: output.typeScript }, ccc.hexFrom(output.data));
  await assertSufficientCkb(signer, MIN_CELL_CAPACITY);
  const payerLock = await resolvePayerLock(signer);
  await tx.completeFeeChangeToLock(signer, payerLock);
  return sendGeoWarsTx(signer, tx, "register");
}
