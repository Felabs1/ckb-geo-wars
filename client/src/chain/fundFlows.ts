import type { FundFlowRecord, FundFlowTransfer } from "../game/fundFlowTypes";
import { computeChainConquestBreakdown, shannonsToGameUnits } from "./chainEconomy";
import { TESTNET_EXPLORER_TX, GEO_WARS_SCRIPT, MIN_CELL_CAPACITY, PROTOCOL_TREASURY_LOCK_HASH } from "./config";
import {
  demoGameWallet,
  networkFeeWallet,
  territoryCellWallet,
  walletForLock,
} from "./walletLabels";
import { sellerOnChainPayoutCapacity } from "./resolveOwnerLock";
import { buildGeoWarsTypeScript } from "./geoWarsScript";

let flowIdCounter = 0;

export function nextFundFlowId(): string {
  flowIdCounter += 1;
  return `flow-${Date.now()}-${flowIdCounter}`;
}

function transfer(
  from: FundFlowTransfer["from"],
  to: FundFlowTransfer["to"],
  amountShannons: bigint,
  kind: FundFlowTransfer["kind"],
  note?: string
): FundFlowTransfer {
  return {
    from,
    to,
    amountShannons,
    amountGame: shannonsToGameUnits(amountShannons),
    kind,
    note,
  };
}

function gameTransfer(
  from: FundFlowTransfer["from"],
  to: FundFlowTransfer["to"],
  amountGame: number,
  note?: string
): FundFlowTransfer {
  const shannons = BigInt(Math.round(amountGame * 100_000_000));
  return {
    from,
    to,
    amountShannons: shannons,
    amountGame,
    kind: "game-ledger",
    note,
  };
}

export function buildGameConquestFlows(params: {
  buyerLockHash: string;
  buyerAddress?: string | null;
  sellerLockHash: string | null;
  wasUnclaimed: boolean;
  listedShannons: bigint;
  sellerOnChainShannons?: bigint;
  tributeRecipients?: Array<{ label: string; lockHash: string; amountGame: number }>;
}): FundFlowTransfer[] {
  const breakdown = computeChainConquestBreakdown(params.listedShannons);
  const ctx = {
    userLockHash: params.buyerLockHash,
    userAddress: params.buyerAddress,
  };
  const buyer = walletForLock(params.buyerLockHash, ctx);
  const protocol = walletForLock(PROTOCOL_TREASURY_LOCK_HASH, ctx);

  const flows: FundFlowTransfer[] = [];
  const sellerPaidOnChain =
    (params.sellerOnChainShannons ?? 0n) > 0n &&
    !params.wasUnclaimed &&
    params.sellerLockHash;

  if (!sellerPaidOnChain && !params.wasUnclaimed && params.sellerLockHash) {
    const seller = walletForLock(params.sellerLockHash, {
      ...ctx,
      fallbackLabel: "Previous owner",
    });
    flows.push(
      transfer(
        buyer,
        seller,
        breakdown.sellerPayoutShannons,
        "game-ledger",
        "Seller payout (game ledger)"
      )
    );
  } else if (!sellerPaidOnChain && breakdown.sellerPayoutShannons > 0n) {
    flows.push(
      transfer(
        buyer,
        protocol,
        breakdown.sellerPayoutShannons,
        "game-ledger",
        "Unclaimed tile — seller share → protocol"
      )
    );
  }

  flows.push(
    transfer(
      buyer,
      protocol,
      breakdown.protocolFeeShannons,
      "game-ledger",
      "1% protocol fee"
    )
  );

  if (params.tributeRecipients && params.tributeRecipients.length > 0) {
    params.tributeRecipients.forEach((r) => {
      if (r.amountGame <= 0) return;
      flows.push(
        gameTransfer(
          buyer,
          walletForLock(r.lockHash, { fallbackLabel: r.label }),
          r.amountGame,
          "Imperial tribute share"
        )
      );
    });
  } else {
    flows.push(
      transfer(
        buyer,
        walletForLock("tribute:hotspots", { fallbackLabel: "Top 3 Hotspot pools" }),
        breakdown.tributePoolShannons,
        "game-ledger",
        "2% tribute → hotspot citizens"
      )
    );
  }

  return flows;
}

export function buildDemoConquestFlows(params: {
  buyerId: string;
  sellerId: string;
  wasUnclaimed: boolean;
  breakdown: {
    sellerPayout: number;
    protocolFee: number;
    tributePool: number;
  };
  tributeRecipients?: Array<{ label: string; id: string; amount: number }>;
}): FundFlowTransfer[] {
  const buyer = demoGameWallet("You (game wallet)", params.buyerId);
  const protocol = demoGameWallet("Protocol Treasury", "protocol");

  const flows: FundFlowTransfer[] = [];

  if (!params.wasUnclaimed && params.sellerId !== "System") {
    flows.push(
      gameTransfer(
        buyer,
        demoGameWallet(
          params.sellerId === "You" ? "You (game wallet)" : params.sellerId,
          params.sellerId
        ),
        params.breakdown.sellerPayout,
        "Principal + profit − fees"
      )
    );
  } else if (params.breakdown.sellerPayout > 0) {
    flows.push(
      gameTransfer(buyer, protocol, params.breakdown.sellerPayout, "Unclaimed — to protocol")
    );
  }

  flows.push(gameTransfer(buyer, protocol, params.breakdown.protocolFee, "1% protocol fee"));

  if (params.tributeRecipients?.length) {
    params.tributeRecipients.forEach((r) => {
      if (r.amount <= 0) return;
      flows.push(
        gameTransfer(
          buyer,
          demoGameWallet(r.label, r.id),
          r.amount,
          "Imperial tribute share"
        )
      );
    });
  } else {
    flows.push(
      gameTransfer(
        buyer,
        demoGameWallet("Top 3 Hotspot pools", "tribute"),
        params.breakdown.tributePool,
        "2% tribute"
      )
    );
  }

  return flows;
}

export function buildRegisterOnChainFlows(params: {
  userLockHash: string;
  userAddress?: string | null;
  cellCapacity?: bigint;
}): FundFlowTransfer[] {
  const buyer = walletForLock(params.userLockHash, {
    userLockHash: params.userLockHash,
    userAddress: params.userAddress,
  });
  const territory = territoryCellWallet(GEO_WARS_SCRIPT.codeHash);
  const cap = params.cellCapacity ?? MIN_CELL_CAPACITY;

  return [
    transfer(
      buyer,
      territory,
      cap,
      "on-chain",
      "Locked in new territory cell (~61 CKB minimum occupancy)"
    ),
  ];
}

export function mergeOnChainFeeFlow(
  flows: FundFlowTransfer[],
  params: {
    userLockHash: string;
    userAddress?: string | null;
    netFromWallet: bigint;
    alreadyAllocated: bigint;
  }
): FundFlowTransfer[] {
  const fee = params.netFromWallet - params.alreadyAllocated;
  if (fee <= 0n) return flows;

  const buyer = walletForLock(params.userLockHash, {
    userLockHash: params.userLockHash,
    userAddress: params.userAddress,
  });

  return [
    ...flows,
    transfer(buyer, networkFeeWallet(), fee, "on-chain", "Miner / network fee"),
  ];
}

export function createFundFlowRecord(params: {
  title: string;
  txHash?: string;
  transfers: FundFlowTransfer[];
}): FundFlowRecord {
  return {
    id: nextFundFlowId(),
    title: params.title,
    txHash: params.txHash,
    explorerUrl: params.txHash ? TESTNET_EXPLORER_TX(params.txHash) : undefined,
    timestamp: Date.now(),
    transfers: params.transfers,
  };
}

export function parseOnChainTxOutputs(
  outputs: Array<{ capacity: bigint; lockHash: string; hasGeoWarsType: boolean }>,
  params: {
    txKind: "register" | "conquer";
    userLockHash: string | null;
    userAddress?: string | null;
    sellerLockHash?: string | null;
  }
): FundFlowTransfer[] {
  const flows: FundFlowTransfer[] = [];
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const territory = territoryCellWallet(typeScript.codeHash);
  const recycledTerritory: FundFlowTransfer["from"] = {
    label: "Territory cell (input)",
    lockHash: `territory-in:${typeScript.codeHash.slice(0, 10)}`,
  };

  outputs.forEach((out) => {
    if (out.hasGeoWarsType) {
      if (params.txKind === "register" && params.userLockHash) {
        const buyer = walletForLock(params.userLockHash, {
          userLockHash: params.userLockHash,
          userAddress: params.userAddress,
        });
        flows.push(
          transfer(
            buyer,
            territory,
            out.capacity,
            "on-chain",
            "New territory cell — CKB locked from your JoyID"
          )
        );
      } else if (params.txKind === "conquer") {
        flows.push(
          transfer(
            recycledTerritory,
            territory,
            out.capacity,
            "on-chain",
            "Territory cell recycled (same ~61 CKB — not a new deposit from you)"
          )
        );
      }
      return;
    }

    const isBuyer =
      params.userLockHash &&
      out.lockHash.toLowerCase() === params.userLockHash.toLowerCase();
    const isSeller =
      params.sellerLockHash &&
      out.lockHash.toLowerCase() === params.sellerLockHash.toLowerCase();

    if (isSeller && params.userLockHash && !isBuyer) {
      const buyer = walletForLock(params.userLockHash, {
        userLockHash: params.userLockHash,
        userAddress: params.userAddress,
      });
      const seller = walletForLock(params.sellerLockHash!, {
        userLockHash: params.userLockHash,
        fallbackLabel: "Previous owner",
      });
      flows.push(
        transfer(
          buyer,
          seller,
          out.capacity,
          "on-chain",
          "Liquidation — real CKB to previous owner's JoyID"
        )
      );
      return;
    }
  });

  return flows;
}

export function buildConquerPreviewOnChain(params: {
  buyerLockHash: string;
  buyerAddress?: string | null;
  sellerLockHash: string | null;
  wasUnclaimed: boolean;
  listedShannons: bigint;
}): FundFlowTransfer[] {
  const typeScript = buildGeoWarsTypeScript(0, 0);
  const territory = territoryCellWallet(typeScript.codeHash);
  const recycled: FundFlowTransfer["from"] = {
    label: "Territory cell (input)",
    lockHash: `territory-in:${typeScript.codeHash.slice(0, 10)}`,
  };
  const buyer = walletForLock(params.buyerLockHash, {
    userLockHash: params.buyerLockHash,
    userAddress: params.buyerAddress,
  });

  const flows: FundFlowTransfer[] = [
    transfer(
      recycled,
      territory,
      MIN_CELL_CAPACITY,
      "on-chain",
      "Recycled in tx — not a new 61 CKB deposit from your JoyID"
    ),
  ];

  if (!params.wasUnclaimed && params.sellerLockHash) {
    const payout = sellerOnChainPayoutCapacity(params.listedShannons);
    flows.unshift(
      transfer(
        buyer,
        walletForLock(params.sellerLockHash, {
          fallbackLabel: "Previous owner",
        }),
        payout,
        "on-chain",
        "Real CKB liquidation to previous owner's JoyID (CKB min cell size)"
      )
    );
  }

  return flows;
}

/** @deprecated Use parseOnChainTxOutputs */
export function parseTerritoryOutputsFromTx(
  outputs: Array<{ capacity: bigint; lockHash: string; hasGeoWarsType: boolean }>,
  params: {
    userLockHash: string | null;
    userAddress?: string | null;
  }
): FundFlowTransfer[] {
  return parseOnChainTxOutputs(outputs, {
    txKind: "register",
    userLockHash: params.userLockHash,
    userAddress: params.userAddress,
  });
}
