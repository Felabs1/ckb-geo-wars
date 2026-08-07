import { ccc } from "@ckb-ccc/connector-react";
import { buildGeoWarsTypeScript, buildTerritoryLock } from "../geoWarsScript";
import { DEFAULT_LISTED_PRICE_SHANNONS } from "../config";
import { encodeTerritoryCellData, unclaimedTerritory } from "../territoryData";

export interface BootstrapOutput {
  territoryLock: ccc.Script;
  typeScript: ccc.Script;
  data: Uint8Array;
}

export async function buildBootstrapOutput(client: ccc.Client, countryIso: string): Promise<BootstrapOutput> {
  const territoryLock = await buildTerritoryLock(client);
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const data = encodeTerritoryCellData(unclaimedTerritory(DEFAULT_LISTED_PRICE_SHANNONS), countryIso);
  return { territoryLock, typeScript, data };
}
