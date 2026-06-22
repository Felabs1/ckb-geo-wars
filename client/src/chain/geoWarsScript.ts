import { ccc } from "@ckb-ccc/connector-react";
import { GEO_WARS_CELL_DEPS, GEO_WARS_SCRIPT } from "./config";

/** Type script args: territory input index + territory output index. */
export function buildGeoWarsTypeScript(
  inputIndex = 0,
  outputIndex = 0
): ccc.Script {
  const args = ccc.hexFrom(new Uint8Array([inputIndex, outputIndex]));
  return ccc.Script.from({
    codeHash: GEO_WARS_SCRIPT.codeHash,
    hashType: GEO_WARS_SCRIPT.hashType,
    args,
  });
}

/**
 * Territory cells use AlwaysSuccess lock — ownership lives in cell data.
 * Anyone can submit a conquest tx; the type script enforces the rules.
 */
export async function buildTerritoryLock(
  client: ccc.Client
): Promise<ccc.Script> {
  return ccc.Script.fromKnownScript(client, ccc.KnownScript.AlwaysSuccess, "0x");
}

export function geoWarsCellDeps(): ccc.CellDep[] {
  return GEO_WARS_CELL_DEPS.map((dep) => ccc.CellDep.from(dep));
}

export function newGeoWarsTransaction(): ccc.Transaction {
  return ccc.Transaction.from({ cellDeps: geoWarsCellDeps() });
}
