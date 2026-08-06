import { ccc } from "@ckb-ccc/connector-react";
import { Tile } from "../game/types";
import {
  DEFAULT_LISTED_PRICE_SHANNONS,
  MIN_CELL_CAPACITY,
} from "./config";
import {
  buildGeoWarsTypeScript,
  buildTerritoryLock,
  newGeoWarsTransaction,
} from "./geoWarsScript";
import { nationIdFromName, nationNameFromId } from "./nationIds";
import {
  decodeTerritoryCellData,
  encodeTerritoryCellData,
  isUnclaimedOwner,
  lockHashHexToOwnerId,
  normalizeMapIso,
  ownerIdToHex,
  ownerIdsEqual,
  unclaimedTerritory,
} from "./territoryData";
import {
  assertSufficientCkb,
  findTerritoryOutputIndex,
  sendGeoWarsTx,
} from "./txUtils";
import {
  cacheUserLockScript,
  resolveLockScriptByHash,
  sellerOnChainPayoutCapacity,
} from "./resolveOwnerLock";
import {
  ChainConquestBreakdown,
  computeChainConquestBreakdown,
} from "./chainEconomy";
import { chainDebug } from "./debugLog";

export interface ConquestResult {
  txHash: string;
  breakdown: ChainConquestBreakdown;
  wasUnclaimed: boolean;
  victimNation: string;
  victimOwnerLockHash: string | null;
  /** Real CKB capacity sent to seller output (0 if unclaimed). */
  sellerPayoutOnChain: bigint;
}

export interface ChainTerritorySnapshot {
  countryIso: string;
  outPoint: { txHash: string; index: number };
  listedPriceShannons: bigint;
  ownerLockHash: string;
  nationId: number;
  isUnclaimed: boolean;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readCellData(cell: ccc.Cell, context: string): Uint8Array | null {
  if (cell.outputData == null) {
    chainDebug.warn("Cells", `skip cell — outputData is null (${context})`, {
      txHash: cell.outPoint.txHash,
      index: Number(cell.outPoint.index),
    });
    return null;
  }
  try {
    return ccc.bytesFrom(cell.outputData);
  } catch (err) {
    chainDebug.warn("Cells", `skip cell — bytesFrom failed (${context})`, {
      txHash: cell.outPoint.txHash,
      index: Number(cell.outPoint.index),
      err,
    });
    return null;
  }
}

export async function getUserLockHash(signer: ccc.Signer): Promise<string> {
  const addr = await signer.getRecommendedAddressObj();
  return addr.script.hash();
}

export async function fetchGeoWarsTerritories(
  client: ccc.Client
): Promise<ChainTerritorySnapshot[]> {
  chainDebug.step("Fetch", "fetchGeoWarsTerritories start");
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const byIso = new Map<string, ChainTerritorySnapshot>();
  let scanned = 0;
  let skippedNoData = 0;
  let skippedDecode = 0;
  let skippedIso = 0;

  try {
    for await (const cell of client.findCellsByType(typeScript, true)) {
      scanned += 1;
      const raw = readCellData(cell, "fetchGeoWarsTerritories");
      if (!raw) {
        skippedNoData += 1;
        continue;
      }

      const decoded = decodeTerritoryCellData(raw);
      if (!decoded) {
        skippedDecode += 1;
        chainDebug.warn("Fetch", "skip cell — decode failed", {
          txHash: cell.outPoint.txHash,
          index: Number(cell.outPoint.index),
          dataLen: raw.length,
        });
        continue;
      }

      const countryIso = normalizeMapIso(decoded.countryIso || "");
      if (!countryIso) {
        skippedIso += 1;
        continue;
      }

      const snap: ChainTerritorySnapshot = {
        countryIso,
        outPoint: {
          txHash: cell.outPoint.txHash,
          index: Number(cell.outPoint.index),
        },
        listedPriceShannons: decoded.price,
        ownerLockHash: ownerIdToHex(decoded.ownerId),
        nationId: decoded.nationId,
        isUnclaimed: isUnclaimedOwner(decoded.ownerId),
      };

      const prev = byIso.get(countryIso);
      if (!prev) {
        byIso.set(countryIso, snap);
        continue;
      }
      if (prev.isUnclaimed && !snap.isUnclaimed) {
        chainDebug.step("Fetch", `dedupe ${countryIso}: prefer conquered over unclaimed`);
        byIso.set(countryIso, snap);
        continue;
      }
      if (!prev.isUnclaimed && snap.isUnclaimed) {
        continue;
      }
      byIso.set(countryIso, snap);
    }
  } catch (err) {
    chainDebug.error("Fetch", "findCellsByType failed", err, { scanned });
    throw err;
  }

  const snapshots = Array.from(byIso.values());
  chainDebug.step("Fetch", "fetchGeoWarsTerritories done", {
    scanned,
    skippedNoData,
    skippedDecode,
    skippedIso,
    uniqueTerritories: snapshots.length,
    isos: snapshots.map((s) => s.countryIso),
  });
  return snapshots;
}

export async function fetchLiveTerritoryByIso(
  client: ccc.Client,
  countryIso: string
): Promise<ChainTerritorySnapshot | null> {
  const iso = normalizeMapIso(countryIso);
  chainDebug.step("Fetch", `fetchLiveTerritoryByIso(${iso})`);
  const snapshots = await fetchGeoWarsTerritories(client);
  const found = snapshots.find((s) => s.countryIso === iso) ?? null;
  chainDebug.step("Fetch", found ? `found live territory ${iso}` : `no territory for ${iso}`, found ?? {});
  return found;
}

export async function bootstrapTerritoryOnChain(
  signer: ccc.Signer,
  countryIso: string
): Promise<{ txHash: string; outPoint: { txHash: string; index: number } }> {
  chainDebug.step("Register", `bootstrapTerritoryOnChain(${countryIso}) start`);
  const client = signer.client;
  const territoryLock = await buildTerritoryLock(client);
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const data = encodeTerritoryCellData(
    unclaimedTerritory(DEFAULT_LISTED_PRICE_SHANNONS),
    countryIso
  );

  const tx = newGeoWarsTransaction();
  tx.addOutput(
    {
      capacity: MIN_CELL_CAPACITY,
      lock: territoryLock,
      type: typeScript,
    },
    ccc.hexFrom(data)
  );

  await assertSufficientCkb(signer, MIN_CELL_CAPACITY);

  const payerLock = (await signer.getRecommendedAddressObj()).script;
  const payerHash = payerLock.hash();
  cacheUserLockScript(
    typeof payerHash === "string" ? payerHash : String(payerHash),
    payerLock
  );
  await tx.completeFeeChangeToLock(signer, payerLock);

  const txHash = await sendGeoWarsTx(signer, tx, "register");
  const outputIndex = await findTerritoryOutputIndex(client, txHash, typeScript);

  const result = {
    txHash,
    outPoint: { txHash, index: outputIndex },
  };
  chainDebug.step("Register", "bootstrapTerritoryOnChain success", result);
  return result;
}

async function resolveLiveTerritoryForConquest(
  client: ccc.Client,
  tile: Tile,
  cachedOutPoint?: { txHash: string; index: number },
  maxAttempts = 5
): Promise<{ snap: ChainTerritorySnapshot; live: ccc.Cell }> {
  const iso = normalizeMapIso(tile.id);
  chainDebug.step("Conquer", `resolveLiveTerritoryForConquest(${tile.name} / ${iso})`);

  // Fast path: we already know this territory's cell outpoint from the last
  // sync, so read it directly instead of scanning every Geo-Wars cell on chain.
  if (cachedOutPoint) {
    const live = await client.getCellLive(cachedOutPoint, true, true);
    const raw = live ? readCellData(live, "resolveLiveTerritoryForConquest/cached") : null;
    const decoded = raw ? decodeTerritoryCellData(raw) : null;
    if (live && decoded) {
      chainDebug.step("Conquer", "resolved via cached outPoint (no scan)", cachedOutPoint);
      const snap: ChainTerritorySnapshot = {
        countryIso: iso,
        outPoint: cachedOutPoint,
        listedPriceShannons: decoded.price,
        ownerLockHash: ownerIdToHex(decoded.ownerId),
        nationId: decoded.nationId,
        isUnclaimed: isUnclaimedOwner(decoded.ownerId),
      };
      return { snap, live };
    }
    chainDebug.warn("Conquer", "cached outPoint stale/spent — falling back to scan", cachedOutPoint);
  }

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    chainDebug.step("Conquer", `live lookup attempt ${attempt + 1}/${maxAttempts}`);
    const snap = await fetchLiveTerritoryByIso(client, iso);
    if (!snap) {
      chainDebug.error("Conquer", "territory not registered on chain", undefined, {
        tileId: tile.id,
        iso,
      });
      throw new Error(
        `${tile.name} is not registered on chain — register it first`
      );
    }

    const live = await client.getCellLive(snap.outPoint, true, true);
    if (live) {
      chainDebug.step("Conquer", "live cell found", {
        outPoint: snap.outPoint,
        listedPriceShannons: snap.listedPriceShannons,
        isUnclaimed: snap.isUnclaimed,
      });
      return { snap, live };
    }

    chainDebug.warn("Conquer", "getCellLive returned null — indexer lag?", {
      attempt: attempt + 1,
      outPoint: snap.outPoint,
    });
    if (attempt < maxAttempts - 1) {
      await sleep(2000);
    }
  }

  chainDebug.error("Conquer", "cell never became live", undefined, {
    tileId: tile.id,
    iso,
    maxAttempts,
  });
  throw new Error(
    `Territory cell for ${tile.name} is not live yet — wait a few seconds after register, then try again`
  );
}

export async function conquerTerritoryOnChain(
  signer: ccc.Signer,
  client: ccc.Client,
  tile: Tile,
  homeNation: string,
  nationNames: string[]
): Promise<ConquestResult> {
  chainDebug.step("Conquer", "conquerTerritoryOnChain start", {
    tileId: tile.id,
    tileName: tile.name,
    homeNation,
    nationCount: nationNames.length,
  });

  const { snap, live } = await resolveLiveTerritoryForConquest(
    client,
    tile,
    tile.chain?.outPoint
  );

  const raw = readCellData(live, "conquerTerritoryOnChain");
  if (!raw) {
    throw new Error("Territory cell has no data");
  }

  const decoded = decodeTerritoryCellData(raw);
  if (!decoded) {
    chainDebug.error("Conquer", "invalid territory cell data", undefined, {
      dataLen: raw.length,
      outPoint: live.outPoint,
    });
    throw new Error("Invalid territory cell data");
  }

  const userLockHash = await getUserLockHash(signer);
  const currentOwnerHex = ownerIdToHex(decoded.ownerId);
  if (
    !isUnclaimedOwner(decoded.ownerId) &&
    currentOwnerHex.toLowerCase() === userLockHash.toLowerCase()
  ) {
    chainDebug.warn("Conquer", "already own this territory");
    throw new Error("You already own this territory on chain");
  }

  const buyerLock = (await signer.getRecommendedAddressObj()).script;
  const buyerLockHash = buyerLock.hash();
  const buyerLockHashStr =
    typeof buyerLockHash === "string" ? buyerLockHash : String(buyerLockHash);
  cacheUserLockScript(buyerLockHashStr, buyerLock);
  const buyerOwnerId = lockHashHexToOwnerId(buyerLockHashStr);
  chainDebug.step("Conquer", "buyer owner id", {
    lockHash: buyerLockHashStr,
    ownerIdLen: buyerOwnerId.length,
  });
  const nationId = nationIdFromName(homeNation, nationNames);
  if (nationId === 0) {
    chainDebug.error("Conquer", "unknown home nation", undefined, {
      homeNation,
      nationNames: nationNames.slice(0, 10),
    });
    throw new Error(`Unknown home nation: ${homeNation}`);
  }

  const wasUnclaimed = isUnclaimedOwner(decoded.ownerId);
  const victimOwnerLockHash = wasUnclaimed ? null : currentOwnerHex;
  const victimNation =
    nationNameFromId(decoded.nationId, nationNames) ?? "Unclaimed";

  const breakdown = computeChainConquestBreakdown(decoded.price);
  const newPrice = breakdown.paymentShannons;
  chainDebug.step("Conquer", "building conquest tx", {
    listedShannons: decoded.price,
    paymentShannons: newPrice,
    wasUnclaimed,
    victimNation,
    nationId,
    inputOutPoint: snap.outPoint,
  });
  const newData = encodeTerritoryCellData(
    { ownerId: buyerOwnerId, nationId, price: newPrice },
    tile.id
  );

  const typeScript = buildGeoWarsTypeScript(0, 0);
  const territoryLock = await buildTerritoryLock(client);

  const tx = newGeoWarsTransaction();
  tx.addInput({
    previousOutput: live.outPoint,
    since: "0x0",
  });
  tx.addOutput(
    {
      capacity: MIN_CELL_CAPACITY,
      lock: territoryLock,
      type: typeScript,
    },
    ccc.hexFrom(newData)
  );

  let sellerPayoutOnChain = 0n;
  if (!wasUnclaimed && victimOwnerLockHash) {
    const sellerLock = await resolveLockScriptByHash(
      client,
      victimOwnerLockHash,
      live.outPoint.txHash
    );
    if (!sellerLock) {
      throw new Error(
        "Could not resolve previous owner's JoyID lock — they must have conquered this tile on-chain at least once from a JoyID wallet"
      );
    }
    sellerPayoutOnChain = sellerOnChainPayoutCapacity(decoded.price);
    chainDebug.step("Conquer", "seller payout output", {
      victimOwnerLockHash,
      sellerPayoutOnChain,
      sellerLockHash: sellerLock.hash(),
    });
    tx.addOutput({
      capacity: sellerPayoutOnChain,
      lock: sellerLock,
    });
  }

  const territoryInputIdx = tx.inputs.findIndex((input) =>
    input.previousOutput.eq(live.outPoint)
  );
  if (territoryInputIdx !== 0) {
    throw new Error(
      `Territory input must be index 0 (got ${territoryInputIdx}). Rebuild the tx.`
    );
  }

  await assertSufficientCkb(signer, 0n, sellerPayoutOnChain);
  await tx.completeFeeChangeToLock(signer, buyerLock);
  const txHash = await sendGeoWarsTx(signer, tx, "conquer");
  const result = {
    txHash,
    breakdown,
    wasUnclaimed,
    victimNation,
    victimOwnerLockHash,
    sellerPayoutOnChain,
  };
  chainDebug.step("Conquer", "conquerTerritoryOnChain success", result);
  return result;
}

export function resolveOwnerId(
  ownerLockHash: string,
  userLockHash: string | null,
  isUnclaimed: boolean
): string {
  if (isUnclaimed) return "System";
  if (userLockHash && ownerLockHash.toLowerCase() === userLockHash.toLowerCase()) {
    return "You";
  }
  return ownerLockHash.slice(0, 10) + "…";
}

export async function waitForIndexer(ms = 5000): Promise<void> {
  await sleep(ms);
}

export function verifyOwnerMatch(
  decodedOwner: Uint8Array,
  lockHashHex: string
): boolean {
  return ownerIdsEqual(decodedOwner, lockHashHexToOwnerId(lockHashHex));
}
