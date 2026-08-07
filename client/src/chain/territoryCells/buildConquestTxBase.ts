import { ccc } from "@ckb-ccc/connector-react";
import { MIN_CELL_CAPACITY } from "../config";
import { newGeoWarsTransaction, buildTerritoryLock, buildGeoWarsTypeScript } from "../geoWarsScript";
import { encodeTerritoryCellData } from "../territoryData";

export interface ConquestTxInputs {
  live: ccc.Cell;
  buyerOwnerId: Uint8Array;
  nationId: number;
  newPrice: bigint;
  tileId: string;
}

export async function buildConquestTxBase(client: ccc.Client, input: ConquestTxInputs): Promise<{ tx: ccc.Transaction; typeScript: ccc.Script }> {
  const newData = encodeTerritoryCellData({ ownerId: input.buyerOwnerId, nationId: input.nationId, price: input.newPrice }, input.tileId);
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const territoryLock = await buildTerritoryLock(client);
  const tx = newGeoWarsTransaction();
  tx.addInput({ previousOutput: input.live.outPoint, since: "0x0" });
  tx.addOutput({ capacity: MIN_CELL_CAPACITY, lock: territoryLock, type: typeScript }, ccc.hexFrom(newData));
  return { tx, typeScript };
}
