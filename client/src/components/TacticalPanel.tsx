import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { useGame } from "../game/GameContext";
import { getHotspotRank, getSwitchFee } from "../game/allegiance";
import {
  buildConquerPreviewOnChain,
  buildGameConquestFlows,
  buildRegisterOnChainFlows,
  computeChainConquestBreakdown,
  conquestPaymentShannons,
  formatShannonsAsCkb,
  getUserLockHash,
  sellerOnChainPayoutCapacity,
} from "../chain";
import { isUnclaimedOwner, lockHashHexToOwnerId } from "../chain/territoryData";
import type { FundFlowTransfer } from "../game/fundFlowTypes";
import { computeTopSuperpowers } from "../game/economy";
import { splitTributeAmongCitizens } from "../game/tribute";
import NationSwitchModal from "./NationSwitchModal";
import NationPickerModal from "./NationPickerModal";
import { FundFlowConfirmModal } from "./FundFlowPanel";

const TacticalPanel: React.FC = () => {
  const {
    selectedHexId,
    grid,
    nations,
    myNation,
    myNationColor,
    topSuperpowers,
    hasPledged,
    wallet,
    pledgeNation,
    switchNation,
    userConquerTile,
    registerTerritoryOnChain,
    getListedPrice,
    getConquestCost,
    seasonProgress,
    isSimulating,
    chainPending,
    liveSessionActive,
  } = useGame();

  const signer = ccc.useSigner();
  const [ckbBalance, setCkbBalance] = useState<bigint | null>(null);
  const [userLockHash, setUserLockHash] = useState<string | null>(null);
  const [userAddress, setUserAddress] = useState<string | null>(null);
  const [showFundFlow, setShowFundFlow] = useState(false);
  const [fundFlowAction, setFundFlowAction] = useState<"conquer" | "register" | null>(
    null
  );

  useEffect(() => {
    if (!signer || !isSimulating) {
      setCkbBalance(null);
      setUserLockHash(null);
      setUserAddress(null);
      return;
    }
    void signer.getBalance().then(setCkbBalance);
    void getUserLockHash(signer).then(setUserLockHash);
    void signer.getRecommendedAddress().then(setUserAddress).catch(() => setUserAddress(null));
  }, [signer, isSimulating, chainPending]);

  const [showNationPicker, setShowNationPicker] = useState(false);
  const [pendingSwitch, setPendingSwitch] = useState<{
    nation: string;
    color: string;
    fee: number;
    rank: number | null;
  } | null>(null);

  const tile = selectedHexId ? grid[selectedHexId] : null;
  const sortedNations = Object.keys(nations).sort();
  const isHotspot = hasPledged && topSuperpowers.includes(myNation);
  const isOnChain = Boolean(tile?.chain);
  const useChain = isSimulating && isOnChain;

  const listedPrice = tile
    ? useChain
      ? tile.chain!.listedPriceShannons
      : getListedPrice(tile)
    : 0;
  const conquestCost = tile
    ? useChain
      ? conquestPaymentShannons(tile.chain!.listedPriceShannons)
      : getConquestCost(tile)
    : 0;

  const alreadyOwned = tile?.ownerId === "You";
  const canAfford = liveSessionActive
    ? true // the Fikey session cap enforces spend limits during live play
    : useChain
    ? ckbBalance !== null && ckbBalance >= conquestCost
    : wallet >= (conquestCost as number);
  const canConquer = Boolean(
    tile && hasPledged && !alreadyOwned && (isOnChain || liveSessionActive)
  );
  const canRegister =
    Boolean(tile && hasPledged && isSimulating && !isOnChain && signer);
  const canExecute = canConquer && canAfford && !chainPending;
  const isDiscounted =
    !useChain && tile?.ownerNation === "Unclaimed" && seasonProgress >= 0.5;

  const previewTransfers = useMemo((): FundFlowTransfer[] => {
    if (!tile || !userLockHash || !fundFlowAction) return [];

    if (fundFlowAction === "register") {
      return buildRegisterOnChainFlows({
        userLockHash,
        userAddress,
      });
    }

    if (!tile.chain) return [];

    const listedShannons = tile.chain.listedPriceShannons;
    const breakdown = computeChainConquestBreakdown(listedShannons);
    const wasUnclaimed =
      tile.ownerNation === "Unclaimed" ||
      isUnclaimedOwner(lockHashHexToOwnerId(tile.chain.ownerLockHash));
    const sellerLock = wasUnclaimed ? null : tile.chain.ownerLockHash;

    const nationNames = Object.keys(nations);
    const hotspotsAfter = computeTopSuperpowers(grid, nationNames);
    const tributePool = Number(breakdown.tributePoolShannons) / 100_000_000;
    const poolPerNation =
      hotspotsAfter.length > 0 ? tributePool / hotspotsAfter.length : 0;

    const tributeRecipients: Array<{
      label: string;
      lockHash: string;
      amountGame: number;
    }> = [];

    hotspotsAfter.forEach((nation) => {
      if (nation === myNation) return;
      const citizens: Array<{ id: string; label: string; pledgedNation: string }> =
        [{ id: "You", label: "You", pledgedNation: nation }];
      const { shares } = splitTributeAmongCitizens(
        poolPerNation,
        citizens,
        grid
      );
      shares.forEach((s) => {
        if (s.amount > 0) {
          tributeRecipients.push({
            label: s.label,
            lockHash: `citizen:${s.citizenId}`,
            amountGame: s.amount,
          });
        }
      });
    });

    return [
      ...buildConquerPreviewOnChain({
        buyerLockHash: userLockHash,
        buyerAddress: userAddress,
        sellerLockHash: sellerLock,
        wasUnclaimed,
        listedShannons,
      }),
      ...buildGameConquestFlows({
        buyerLockHash: userLockHash,
        buyerAddress: userAddress,
        sellerLockHash: sellerLock,
        wasUnclaimed,
        listedShannons,
        sellerOnChainShannons: wasUnclaimed
          ? 0n
          : sellerOnChainPayoutCapacity(listedShannons),
        tributeRecipients,
      }),
    ];
  }, [
    tile,
    userLockHash,
    userAddress,
    fundFlowAction,
    nations,
    grid,
    myNation,
  ]);

  const formatListed = () => {
    if (useChain) return formatShannonsAsCkb(listedPrice as bigint);
    return `$${(listedPrice as number).toFixed(3)}`;
  };

  const formatCost = () => {
    if (useChain) return formatShannonsAsCkb(conquestCost as bigint);
    return `$${(conquestCost as number).toFixed(3)}`;
  };

  const ownerColor =
    tile && tile.ownerNation !== "Unclaimed"
      ? nations[tile.ownerNation]?.color ?? "#cbd5e1"
      : "#cbd5e1";

  const handleNationSelect = (nation: string, color: string) => {
    setShowNationPicker(false);

    if (!hasPledged) {
      pledgeNation(nation, color);
      return;
    }

    const fee = getSwitchFee(nation, topSuperpowers);
    const rank = getHotspotRank(nation, topSuperpowers);
    setPendingSwitch({ nation, color, fee, rank });
  };

  const handleConfirmSwitch = () => {
    if (!pendingSwitch) return;
    const ok = switchNation(
      pendingSwitch.nation,
      pendingSwitch.color,
      pendingSwitch.fee
    );
    if (ok) setPendingSwitch(null);
  };

  const openConquerPreview = useCallback(() => {
    // Live Fikey session: conquest is a silent Fiber payment — no chain preview,
    // no JoyID. Go straight through.
    if (liveSessionActive) {
      if (!canConquer) return;
      userConquerTile();
      return;
    }
    if (!canExecute) return;
    if (useChain && userLockHash) {
      setFundFlowAction("conquer");
      setShowFundFlow(true);
      return;
    }
    userConquerTile();
  }, [liveSessionActive, canConquer, canExecute, useChain, userLockHash, userConquerTile]);

  const openRegisterPreview = useCallback(() => {
    if (!canRegister || chainPending) return;
    if (userLockHash) {
      setFundFlowAction("register");
      setShowFundFlow(true);
      return;
    }
    registerTerritoryOnChain();
  }, [canRegister, chainPending, userLockHash, registerTerritoryOnChain]);

  const confirmFundFlow = useCallback(() => {
    setShowFundFlow(false);
    if (fundFlowAction === "register") {
      registerTerritoryOnChain();
    } else if (fundFlowAction === "conquer") {
      userConquerTile();
    }
    setFundFlowAction(null);
  }, [fundFlowAction, registerTerritoryOnChain, userConquerTile]);

  const cancelFundFlow = useCallback(() => {
    setShowFundFlow(false);
    setFundFlowAction(null);
  }, []);

  return (
    <>
      {showFundFlow && fundFlowAction && tile && (
        <FundFlowConfirmModal
          title={
            fundFlowAction === "register"
              ? `Register ${tile.name} on chain`
              : `Conquer ${tile.name}`
          }
          subtitle={
            fundFlowAction === "register"
              ? "Real CKB moves from your JoyID into a new territory cell (~61 CKB locked)."
              : "On-chain: you pay the previous owner ~61 CKB (CKB minimum). Territory cell capacity is recycled, not re-deposited."
          }
          transfers={previewTransfers}
          isSimulating={isSimulating}
          pending={chainPending}
          onConfirm={confirmFundFlow}
          onCancel={cancelFundFlow}
        />
      )}

      {showNationPicker && (
        <NationPickerModal
          title={hasPledged ? "Switch Home Nation" : "Pledge Allegiance"}
          subtitle={
            hasPledged
              ? "Hotspot nations cost more to join. Fee is deducted from your game balance."
              : "First choice is free this season. Pick the nation you will fight for."
          }
          nations={nations}
          sortedNations={sortedNations}
          myNation={myNation}
          hasPledged={hasPledged}
          topSuperpowers={topSuperpowers}
          onSelect={handleNationSelect}
          onClose={() => setShowNationPicker(false)}
        />
      )}

      {pendingSwitch && hasPledged && (
        <NationSwitchModal
          fromNation={myNation}
          toNation={pendingSwitch.nation}
          toFlag={nations[pendingSwitch.nation]?.flag ?? "🏳️"}
          fee={pendingSwitch.fee}
          hotspotRank={pendingSwitch.rank}
          wallet={wallet}
          onConfirm={handleConfirmSwitch}
          onCancel={() => setPendingSwitch(null)}
        />
      )}

      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl flex flex-col flex-1 min-h-0 min-w-0 overflow-hidden">
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-4 pb-2">
          <h3 className="text-xs uppercase text-slate-400 font-bold mb-3 tracking-wider">
            Tactical Command
          </h3>

          {!hasPledged ? (
            <button
              type="button"
              onClick={() => setShowNationPicker(true)}
              className="w-full py-3 px-4 rounded-lg border-2 border-dashed border-amber-500/60 bg-amber-900/20 hover:bg-amber-900/40 transition text-left mb-3"
            >
              <div className="text-[10px] uppercase text-amber-400 font-bold tracking-wider mb-1">
                Step 1 · Pledge Allegiance
              </div>
              <div className="text-sm text-white font-bold">
                Choose your Home Nation — free
              </div>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-slate-900 rounded-lg border border-slate-700 p-2 mb-3">
              <div className="flex-1 min-w-0">
                <div className="text-[9px] uppercase text-slate-500 tracking-wider">
                  Home Nation
                </div>
                <div
                  className="font-bold text-sm truncate flex items-center gap-2"
                  style={{ color: myNationColor }}
                >
                  <span className="text-lg leading-none">
                    {nations[myNation]?.flag}
                  </span>
                  {myNation}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowNationPicker(true)}
                className="shrink-0 px-3 py-2 rounded-lg border border-slate-600 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition"
              >
                Change
              </button>
            </div>
          )}

          {isHotspot && (
            <div className="mb-3 bg-amber-900/40 border border-amber-500/50 p-2 rounded text-[10px] text-amber-300 leading-tight">
              <strong className="text-amber-400">🔥 HOTSPOT:</strong> Earning
              global tribute.
            </div>
          )}

          <div className="border-t border-slate-700 pt-3 font-mono text-sm">
            <div className="text-[10px] text-slate-400 uppercase tracking-wide font-bold mb-2">
              Step 2 · Territory
            </div>

            {!tile ? (
              <div className="text-sm text-slate-500 italic text-center border border-dashed border-slate-600 rounded-lg bg-slate-900/50 px-4 py-8">
                {hasPledged
                  ? "Click a country on the map to select a target."
                  : "Pledge allegiance first, then pick a territory."}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-slate-900 p-2 rounded border border-slate-700">
                  <span className="text-slate-500 text-[10px] uppercase">
                    Region
                  </span>
                  <span className="text-white font-bold truncate ml-2">
                    {tile.name}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-900 p-2 rounded border border-slate-700">
                    <span className="text-[9px] text-slate-500 uppercase block">
                      Empire
                    </span>
                    <span
                      className="font-bold truncate block text-sm"
                      style={{ color: ownerColor }}
                    >
                      {tile.ownerNation}
                    </span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-700">
                    <span className="text-[9px] text-slate-500 uppercase block">
                      Listed
                    </span>
                    <span className="text-slate-300 font-bold text-sm">
                      {formatListed()}
                      {isDiscounted && (
                        <span className="text-[9px] text-emerald-400 ml-1">
                          −50%
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-700">
                    <span className="text-[9px] text-slate-500 uppercase block">
                      You pay (×1.20)
                    </span>
                    <span className="text-emerald-400 font-bold text-sm">
                      {formatCost()}
                    </span>
                  </div>
                  {isOnChain && tile.chain && (
                    <div className="col-span-2 bg-slate-900/80 border border-slate-600 p-2 rounded text-[9px] font-mono text-slate-400 space-y-1">
                      <div>
                        <span className="text-slate-500">Owner lock: </span>
                        <span className="text-slate-300">
                          {tile.chain.ownerLockHash.slice(0, 12)}…
                        </span>
                      </div>
                    </div>
                  )}
                  {isOnChain && (
                    <div className="col-span-2 bg-emerald-900/30 border border-emerald-600/40 p-2 rounded text-[10px] text-emerald-300">
                      On-chain · Geo-Wars script validates this cell
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {tile && (
          <div className="shrink-0 p-4 pt-2 border-t border-slate-700 bg-slate-800 space-y-2">
            {canRegister && !liveSessionActive && (
              <button
                type="button"
                onClick={openRegisterPreview}
                disabled={chainPending}
                className="w-full font-bold py-3 rounded-lg border border-sky-500/60 bg-sky-900/30 hover:bg-sky-900/50 text-sky-200 transition disabled:opacity-50"
              >
                {chainPending
                  ? "SUBMITTING…"
                  : `REGISTER ${tile.name.toUpperCase()} ON CHAIN`}
              </button>
            )}
            <button
              type="button"
              onClick={openConquerPreview}
              disabled={!canConquer && !canRegister}
              className={`w-full font-bold py-4 rounded-lg transition-all flex justify-center items-center gap-2 ${
                canExecute
                  ? "bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 border border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  : canConquer
                    ? "bg-amber-900/40 hover:bg-amber-900/60 border border-amber-500/50 text-amber-200"
                    : canRegister
                      ? "bg-slate-700 border border-slate-600 text-slate-500 opacity-50 cursor-not-allowed"
                      : "bg-slate-700 border border-slate-600 text-slate-400 opacity-60 cursor-not-allowed"
              }`}
            >
              {canExecute && (
                <svg
                  className="w-5 h-5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              )}
              <span>
                {chainPending
                  ? "WAITING FOR CKB…"
                  : !hasPledged
                    ? "PLEDGE ALLEGIANCE FIRST"
                    : liveSessionActive
                      ? alreadyOwned
                        ? "ALREADY SECURED"
                        : `CONQUER (${formatCost()})`
                      : !isSimulating
                        ? "ENTER GAME TO PLAY"
                        : !isOnChain
                          ? "REGISTER ON CHAIN FIRST"
                          : !signer
                            ? "CONNECT JOYID"
                            : alreadyOwned
                              ? "ALREADY SECURED"
                              : !canAfford
                                ? useChain
                                  ? `NEED ${formatCost()} CKB`
                                  : `NEED $${(conquestCost as number).toFixed(3)} (HAVE $${wallet.toFixed(3)})`
                                : `CONQUER (${formatCost()})`}
              </span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default TacticalPanel;
