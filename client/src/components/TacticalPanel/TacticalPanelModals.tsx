import React from "react";
import type { Tile, Nation } from "../../game/types";
import type { FundFlowTransfer } from "../../game/fundFlowTypes";
import NationSwitchModal from "../NationSwitchModal";
import NationPickerModal from "../NationPickerModal";
import { FundFlowConfirmModal } from "../FundFlowPanel";
import type { PendingSwitch } from "./useTacticalPanelState";

interface FundFlowModalProps {
  show: boolean; action: "conquer" | "register" | null; tile: Tile | null; transfers: FundFlowTransfer[];
  isSimulating: boolean; pending: boolean; onConfirm: () => void; onCancel: () => void;
}
interface NationPickerProps {
  show: boolean; hasPledged: boolean; nations: Record<string, Nation>; sortedNations: string[];
  myNation: string; topSuperpowers: string[]; onSelect: (n: string, c: string) => void; onClose: () => void;
}
interface NationSwitchProps {
  pendingSwitch: PendingSwitch | null; hasPledged: boolean; myNation: string;
  nations: Record<string, Nation>; wallet: number; onConfirm: () => void; onCancel: () => void;
}

interface TacticalPanelModalsProps {
  fundFlow: FundFlowModalProps;
  nationPicker: NationPickerProps;
  nationSwitch: NationSwitchProps;
}

const TacticalPanelModals: React.FC<TacticalPanelModalsProps> = ({ fundFlow, nationPicker, nationSwitch }) => (
  <>
    {fundFlow.show && fundFlow.action && fundFlow.tile && <FundFlowConfirmModal title={fundFlow.action === "register" ? `Register ${fundFlow.tile.name} on chain` : `Conquer ${fundFlow.tile.name}`} subtitle={fundFlow.action === "register" ? "Real CKB moves from your JoyID into a new territory cell (~61 CKB locked)." : "On-chain: you pay the previous owner ~61 CKB (CKB minimum). Territory cell capacity is recycled, not re-deposited."} transfers={fundFlow.transfers} isSimulating={fundFlow.isSimulating} pending={fundFlow.pending} onConfirm={fundFlow.onConfirm} onCancel={fundFlow.onCancel} />}
    {nationPicker.show && <NationPickerModal title={nationPicker.hasPledged ? "Switch Home Nation" : "Pledge Allegiance"} subtitle={nationPicker.hasPledged ? "Hotspot nations cost more to join. Fee is deducted from your game balance." : "First choice is free this season. Pick the nation you will fight for."} nations={nationPicker.nations} sortedNations={nationPicker.sortedNations} myNation={nationPicker.myNation} hasPledged={nationPicker.hasPledged} topSuperpowers={nationPicker.topSuperpowers} onSelect={nationPicker.onSelect} onClose={nationPicker.onClose} />}
    {nationSwitch.pendingSwitch && nationSwitch.hasPledged && <NationSwitchModal fromNation={nationSwitch.myNation} toNation={nationSwitch.pendingSwitch.nation} toFlag={nationSwitch.nations[nationSwitch.pendingSwitch.nation]?.flag ?? "🏳️"} fee={nationSwitch.pendingSwitch.fee} hotspotRank={nationSwitch.pendingSwitch.rank} wallet={nationSwitch.wallet} onConfirm={nationSwitch.onConfirm} onCancel={nationSwitch.onCancel} />}
  </>
);

export default TacticalPanelModals;
