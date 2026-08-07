import { ccc } from "@ckb-ccc/connector-react";
import { Tile } from "../../game/types";
import { ownerIdToHex, isUnclaimedOwner } from "../territoryData";
import { chainDebug } from "../debugLog";
import { ConquestResult } from "./types";
import { getUserLockHash } from "./getUserLockHash";
import { resolveAndValidateCell } from "./resolveAndValidateCell";
import { requireNotAlreadyOwner } from "./requireNotAlreadyOwner";
import { resolveBuyerIdentity } from "./resolveBuyerIdentity";
import { requireKnownNationId } from "./requireKnownNationId";
import { computeConquestContext } from "./computeConquestContext";
import { buildConquestTxBase } from "./buildConquestTxBase";
import { addSellerPayoutOutput } from "./addSellerPayoutOutput";
import { assertTerritoryInputIsFirst } from "./assertTerritoryInputIsFirst";
import { finalizeAndSendConquestTx } from "./finalizeAndSendConquestTx";

/**
 * Bounded exception (see refactor plan): builds a single CKB transaction across
 * ten sequential, order-dependent steps culminating in a safety assertion that
 * the territory input is at index 0. Every step is its own file; this function
 * stays as the one place that calls them in the original order, mutating the
 * same `tx` object throughout — splitting the orchestration itself further
 * would risk silently reordering a real on-chain transaction.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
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

  const { snap, live, decoded } = await resolveAndValidateCell(client, tile);
  const userLockHash = await getUserLockHash(signer);
  const currentOwnerHex = ownerIdToHex(decoded.ownerId);
  requireNotAlreadyOwner(currentOwnerHex, userLockHash, isUnclaimedOwner(decoded.ownerId));

  const { buyerLock, buyerOwnerId } = await resolveBuyerIdentity(signer);
  const nationId = requireKnownNationId(homeNation, nationNames);
  const ctx = computeConquestContext(decoded, currentOwnerHex, nationNames);
  const newPrice = ctx.breakdown.paymentShannons;

  chainDebug.step("Conquer", "building conquest tx", {
    listedShannons: decoded.price,
    paymentShannons: newPrice,
    wasUnclaimed: ctx.wasUnclaimed,
    victimNation: ctx.victimNation,
    nationId,
    inputOutPoint: snap.outPoint,
  });

  const { tx } = await buildConquestTxBase(client, {
    live,
    buyerOwnerId,
    nationId,
    newPrice,
    tileId: tile.id,
  });

  let sellerPayoutOnChain = 0n;
  if (!ctx.wasUnclaimed && ctx.victimOwnerLockHash) {
    sellerPayoutOnChain = await addSellerPayoutOutput(
      client,
      tx,
      ctx.victimOwnerLockHash,
      live.outPoint.txHash,
      decoded.price
    );
  }

  assertTerritoryInputIsFirst(tx, live.outPoint);

  const txHash = await finalizeAndSendConquestTx(signer, tx, buyerLock, sellerPayoutOnChain);
  const result: ConquestResult = {
    txHash,
    breakdown: ctx.breakdown,
    wasUnclaimed: ctx.wasUnclaimed,
    victimNation: ctx.victimNation,
    victimOwnerLockHash: ctx.victimOwnerLockHash,
    sellerPayoutOnChain,
  };
  chainDebug.step("Conquer", "conquerTerritoryOnChain success", result);
  return result;
}
