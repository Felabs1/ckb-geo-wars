import { TerritoryData } from "./types";
import { TERRITORY_DATA_LEN, TERRITORY_VERSION } from "./constants";
import { validateOwnerId } from "./validateOwnerId";

export function encodeTerritory(data: TerritoryData): Uint8Array {
  validateOwnerId(data.ownerId);
  const out = new Uint8Array(TERRITORY_DATA_LEN);
  const view = new DataView(out.buffer);
  view.setUint32(0, TERRITORY_VERSION, true);
  out.set(data.ownerId, 4);
  view.setUint32(36, data.nationId, true);
  view.setBigUint64(40, data.price, true);
  return out;
}
