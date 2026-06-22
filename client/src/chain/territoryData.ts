import { DEFAULT_LISTED_PRICE_SHANNONS } from "./config";

export const TERRITORY_VERSION = 1;
export const TERRITORY_DATA_LEN = 48;
export const ISO_SUFFIX_OFFSET = 48;

const UNCLAIMED_OWNER = new Uint8Array(32);

export interface TerritoryData {
  ownerId: Uint8Array;
  nationId: number;
  price: bigint;
}

export interface DecodedTerritoryCell extends TerritoryData {
  countryIso: string;
}

/** Map tile id → 2-letter ISO stored in territory cell data. */
export function normalizeMapIso(countryId: string): string {
  return countryId.trim().toUpperCase().slice(0, 2);
}

export function conquestPaymentShannons(listed: bigint): bigint {
  return listed + listed / 5n;
}

export function encodeTerritory(data: TerritoryData): Uint8Array {
  if (!data.ownerId || data.ownerId.length !== 32) {
    throw new Error(
      `ownerId must be 32 bytes (got ${data.ownerId?.length ?? "null"})`
    );
  }
  const out = new Uint8Array(TERRITORY_DATA_LEN);
  const view = new DataView(out.buffer);
  view.setUint32(0, TERRITORY_VERSION, true);
  out.set(data.ownerId, 4);
  view.setUint32(36, data.nationId, true);
  view.setBigUint64(40, data.price, true);
  return out;
}

export function encodeTerritoryCellData(
  data: TerritoryData,
  countryIso: string
): Uint8Array {
  const base = encodeTerritory(data);
  const iso = new TextEncoder().encode(normalizeMapIso(countryIso));
  const out = new Uint8Array(TERRITORY_DATA_LEN + iso.length);
  out.set(base, 0);
  out.set(iso, ISO_SUFFIX_OFFSET);
  return out;
}

export function decodeTerritoryCellData(bytes: Uint8Array): DecodedTerritoryCell | null {
  if (bytes.length < TERRITORY_DATA_LEN) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const version = view.getUint32(0, true);
  if (version !== TERRITORY_VERSION) return null;

  const ownerId = bytes.slice(4, 36);
  const nationId = view.getUint32(36, true);
  const price = view.getBigUint64(40, true);
  const countryIso =
    bytes.length >= ISO_SUFFIX_OFFSET + 2
      ? new TextDecoder()
          .decode(bytes.slice(ISO_SUFFIX_OFFSET, ISO_SUFFIX_OFFSET + 2))
          .trim()
          .toUpperCase()
      : "";

  return { ownerId, nationId, price, countryIso: countryIso.trim() };
}

export function isUnclaimedOwner(ownerId: Uint8Array): boolean {
  return ownerId.every((b, i) => b === UNCLAIMED_OWNER[i]);
}

export function unclaimedTerritory(
  price: bigint = DEFAULT_LISTED_PRICE_SHANNONS
): TerritoryData {
  return {
    ownerId: UNCLAIMED_OWNER.slice(),
    nationId: 0,
    price,
  };
}

export function ownerIdToHex(ownerId: Uint8Array): string {
  return `0x${Array.from(ownerId)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")}`;
}

export function hexToBytes(hex: string): Uint8Array {
  const normalized = hex.startsWith("0x") ? hex.slice(2) : hex;
  const out = new Uint8Array(normalized.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(normalized.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function lockHashHexToOwnerId(lockHashHex: string): Uint8Array {
  const hex =
    typeof lockHashHex === "string" ? lockHashHex : String(lockHashHex);
  const bytes = hexToBytes(hex);
  if (bytes.length !== 32) {
    throw new Error(`lock hash must be 32 bytes (got ${bytes.length})`);
  }
  return bytes;
}

export function ownerIdsEqual(a: Uint8Array, b: Uint8Array): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

export function formatShannonsAsCkb(shannons: bigint): string {
  const whole = shannons / 100_000_000n;
  const frac = shannons % 100_000_000n;
  if (frac === 0n) return `${whole} CKB`;
  const fracStr = frac.toString().padStart(8, "0").replace(/0+$/, "");
  return `${whole}.${fracStr} CKB`;
}
