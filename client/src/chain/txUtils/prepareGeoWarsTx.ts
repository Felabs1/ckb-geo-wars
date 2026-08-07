import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";

/** Add Geo-Wars + AlwaysSuccess deps; JoyID deps added by the signer on prepare. */
export async function prepareGeoWarsTx(client: ccc.Client, tx: ccc.Transaction): Promise<ccc.Transaction> {
  chainDebug.step("Tx", "prepareGeoWarsTx");
  await tx.addCellDepsOfKnownScripts(client, ccc.KnownScript.AlwaysSuccess);
  return tx;
}
