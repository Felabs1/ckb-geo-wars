import React from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { useGame } from "../../game/GameContext";
import { useTacticalPanelState } from "./useTacticalPanelState";
import { useChainBalanceSync } from "./useChainBalanceSync";
import { computeTacticalDerived } from "./computeTacticalDerived";
import { usePreviewTransfers } from "./usePreviewTransfers";
import { formatListedPrice } from "./formatListedPrice";
import { formatConquestCost } from "./formatConquestCost";
import { computeOwnerColor } from "./computeOwnerColor";
import { makeNationSelectHandler } from "./makeNationSelectHandler";
import { makeConfirmSwitchHandler } from "./makeConfirmSwitchHandler";
import { useOpenConquerPreview } from "./useOpenConquerPreview";
import { useOpenRegisterPreview } from "./useOpenRegisterPreview";
import { useConfirmFundFlow } from "./useConfirmFundFlow";
import { useCancelFundFlow } from "./useCancelFundFlow";
import { computeConquerButtonLabel } from "./computeConquerButtonLabel";
import TacticalPanelModals from "./TacticalPanelModals";
import TacticalPanelBody from "./TacticalPanelBody";
import TacticalPanelFooter from "./TacticalPanelFooter";

/**
 * Bounded exception (see refactor plan): composition root — gathers game
 * context, local UI state, derived values and handlers, then hands them to
 * already-extracted presentational subcomponents. Every piece it calls is
 * independently <=10 lines; this file only wires them together, preserving
 * the original single-component recreation semantics (handlers here are
 * plain closures / useCallback exactly as before, not newly memoized).
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
const TacticalPanel: React.FC = () => {
  const game = useGame();
  const signer = ccc.useSigner();
  const state = useTacticalPanelState();
  useChainBalanceSync({ signer, isSimulating: game.isSimulating, chainPending: game.chainPending, setCkbBalance: state.setCkbBalance, setUserLockHash: state.setUserLockHash, setUserAddress: state.setUserAddress });

  const tile = game.selectedHexId ? game.grid[game.selectedHexId] : null;
  const sortedNations = Object.keys(game.nations).sort();
  const isHotspot = game.hasPledged && game.topSuperpowers.includes(game.myNation);
  const d = computeTacticalDerived({ tile, signer, ckbBalance: state.ckbBalance, wallet: game.wallet, hasPledged: game.hasPledged, isSimulating: game.isSimulating, liveSessionActive: game.liveSessionActive, chainPending: game.chainPending, seasonProgress: game.seasonProgress, getListedPrice: game.getListedPrice, getConquestCost: game.getConquestCost });

  const previewTransfers = usePreviewTransfers({ tile, userLockHash: state.userLockHash, userAddress: state.userAddress, fundFlowAction: state.fundFlowAction, nations: game.nations, grid: game.grid, myNation: game.myNation });
  const listedDisplay = formatListedPrice(d.useChain, d.listedPrice); const costDisplay = formatConquestCost(d.useChain, d.conquestCost);
  const ownerColor = computeOwnerColor(tile, game.nations);

  const handleNationSelect = makeNationSelectHandler({ setShowNationPicker: state.setShowNationPicker, hasPledged: game.hasPledged, pledgeNation: game.pledgeNation, topSuperpowers: game.topSuperpowers, setPendingSwitch: state.setPendingSwitch });
  const handleConfirmSwitch = makeConfirmSwitchHandler(state.pendingSwitch, game.switchNation, state.setPendingSwitch);
  const openConquerPreview = useOpenConquerPreview({ liveSessionActive: game.liveSessionActive, canConquer: d.canConquer, canExecute: d.canExecute, useChain: d.useChain, userLockHash: state.userLockHash, setFundFlowAction: state.setFundFlowAction, setShowFundFlow: state.setShowFundFlow, userConquerTile: game.userConquerTile });
  const openRegisterPreview = useOpenRegisterPreview({ canRegister: d.canRegister, chainPending: game.chainPending, userLockHash: state.userLockHash, setFundFlowAction: state.setFundFlowAction, setShowFundFlow: state.setShowFundFlow, registerTerritoryOnChain: game.registerTerritoryOnChain });
  const confirmFundFlow = useConfirmFundFlow({ fundFlowAction: state.fundFlowAction, setShowFundFlow: state.setShowFundFlow, setFundFlowAction: state.setFundFlowAction, registerTerritoryOnChain: game.registerTerritoryOnChain, userConquerTile: game.userConquerTile });
  const cancelFundFlow = useCancelFundFlow(state.setShowFundFlow, state.setFundFlowAction);

  const label = computeConquerButtonLabel({ chainPending: game.chainPending, hasPledged: game.hasPledged, liveSessionActive: game.liveSessionActive, alreadyOwned: d.alreadyOwned, isSimulating: game.isSimulating, isOnChain: d.isOnChain, hasSigner: Boolean(signer), canAfford: d.canAfford, useChain: d.useChain, conquestCost: d.conquestCost, wallet: game.wallet, costDisplay });

  return (
    <>
      <TacticalPanelModals
        fundFlow={{ show: state.showFundFlow, action: state.fundFlowAction, tile, transfers: previewTransfers, isSimulating: game.isSimulating, pending: game.chainPending, onConfirm: confirmFundFlow, onCancel: cancelFundFlow }}
        nationPicker={{ show: state.showNationPicker, hasPledged: game.hasPledged, nations: game.nations, sortedNations, myNation: game.myNation, topSuperpowers: game.topSuperpowers, onSelect: handleNationSelect, onClose: () => state.setShowNationPicker(false) }}
        nationSwitch={{ pendingSwitch: state.pendingSwitch, hasPledged: game.hasPledged, myNation: game.myNation, nations: game.nations, wallet: game.wallet, onConfirm: handleConfirmSwitch, onCancel: () => state.setPendingSwitch(null) }}
      />
      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl flex flex-col flex-1 min-h-0 min-w-0 overflow-hidden">
        <TacticalPanelBody
          pledgeProps={{ hasPledged: game.hasPledged, isHotspot, myNation: game.myNation, myNationColor: game.myNationColor, flag: game.nations[game.myNation]?.flag, onOpenPicker: () => state.setShowNationPicker(true) }}
          territoryProps={{ tile, hasPledged: game.hasPledged, ownerColor, listedDisplay, costDisplay, isDiscounted: d.isDiscounted, isOnChain: d.isOnChain }}
        />
        <TacticalPanelFooter tile={tile} canRegister={d.canRegister} liveSessionActive={game.liveSessionActive} chainPending={game.chainPending} canConquer={d.canConquer} canExecute={d.canExecute} onRegister={openRegisterPreview} onConquer={openConquerPreview} label={label} />
      </div>
    </>
  );
};

export default TacticalPanel;
