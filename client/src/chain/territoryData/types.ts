export interface TerritoryData {
  ownerId: Uint8Array;
  nationId: number;
  price: bigint;
}

export interface DecodedTerritoryCell extends TerritoryData {
  countryIso: string;
}
