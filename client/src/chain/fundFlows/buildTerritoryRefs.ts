import type { WalletRef } from "../../game/fundFlowTypes";
import { buildGeoWarsTypeScript } from "../geoWarsScript";
import { territoryCellWallet } from "../walletLabels";

export interface TerritoryRefs {
  territory: WalletRef;
  recycledTerritory: WalletRef;
}

export function buildTerritoryRefs(): TerritoryRefs {
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const territory = territoryCellWallet(typeScript.codeHash);
  const recycledTerritory: WalletRef = { label: "Territory cell (input)", lockHash: `territory-in:${typeScript.codeHash.slice(0, 10)}` };
  return { territory, recycledTerritory };
}
