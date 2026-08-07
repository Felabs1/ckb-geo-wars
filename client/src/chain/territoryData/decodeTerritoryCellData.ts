import { DecodedTerritoryCell } from "./types";
import { TERRITORY_DATA_LEN, TERRITORY_VERSION } from "./constants";
import { decodeIsoSuffix } from "./decodeIsoSuffix";

export function decodeTerritoryCellData(bytes: Uint8Array): DecodedTerritoryCell | null {
  if (bytes.length < TERRITORY_DATA_LEN) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(0, true) !== TERRITORY_VERSION) return null;
  const ownerId = bytes.slice(4, 36);
  const nationId = view.getUint32(36, true);
  const price = view.getBigUint64(40, true);
  return { ownerId, nationId, price, countryIso: decodeIsoSuffix(bytes).trim() };
}
