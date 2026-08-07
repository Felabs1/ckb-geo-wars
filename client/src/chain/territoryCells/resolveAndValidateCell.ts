import { ccc } from "@ckb-ccc/connector-react";
import { Tile } from "../../game/types";
import { ChainTerritorySnapshot } from "./types";
import { DecodedTerritoryCell } from "../territoryData";
import { resolveLiveTerritoryForConquest } from "./resolveLiveTerritoryForConquest";
import { requireDecodedCell } from "./requireDecodedCell";

export async function resolveAndValidateCell(client: ccc.Client, tile: Tile): Promise<{ snap: ChainTerritorySnapshot; live: ccc.Cell; decoded: DecodedTerritoryCell }> {
  const { snap, live } = await resolveLiveTerritoryForConquest(client, tile, tile.chain?.outPoint);
  const decoded = requireDecodedCell(live);
  return { snap, live, decoded };
}
