import { normalizeMapIso } from "../../../../chain";

export function findTileIdByIso(gridKeys: string[], iso: string): string | undefined {
  return gridKeys.find((id) => normalizeMapIso(id) === normalizeMapIso(iso));
}
