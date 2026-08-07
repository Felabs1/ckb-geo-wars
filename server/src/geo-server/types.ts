export interface BoardTile {
  iso: string;
  ownerId: string;
  ownerNation: string;
  price: number;
}

export interface ClientInfo {
  id: string;
  nation?: string;
  address?: string;
}

export interface ConquestContext {
  current: BoardTile | undefined;
  prevOwnerId: string;
  prevOwnerNation: string;
  listedPrice: number;
}

export type ConquestResolution =
  | { ok: true; tile: BoardTile; prevOwnerId: string; prevOwnerNation: string; listedPrice: number }
  | { ok: false; reason: string };

export interface ParsedMessage {
  t?: string;
  iso?: string;
  nation?: string;
  address?: string;
  nations?: string[];
}
