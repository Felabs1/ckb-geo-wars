import React from "react";
import { getHotspotLabel } from "../../game/allegiance";
import SwitchSummaryCard from "./SwitchSummaryCard";
import FeeCard from "./FeeCard";
import InsufficientBalanceWarning from "./InsufficientBalanceWarning";
import ModalActions from "./ModalActions";

interface NationSwitchModalProps {
  fromNation: string;
  toNation: string;
  toFlag: string;
  fee: number;
  hotspotRank: number | null;
  wallet: number;
  onConfirm: () => void;
  onCancel: () => void;
}

const NationSwitchModal: React.FC<NationSwitchModalProps> = ({ fromNation, toNation, toFlag, fee, hotspotRank, wallet, onConfirm, onCancel }) => {
  const canAfford = wallet >= fee;
  return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
    <div className="bg-slate-900 border border-slate-600 rounded-xl shadow-2xl max-w-sm w-full p-5 font-mono" role="dialog" aria-labelledby="switch-nation-title"><h2 id="switch-nation-title" className="text-sm uppercase tracking-wider text-slate-300 font-bold mb-4">Switch Home Nation</h2>
      <SwitchSummaryCard fromNation={fromNation} toNation={toNation} toFlag={toFlag} hotspotLabel={getHotspotLabel(hotspotRank)} />
      <FeeCard fee={fee} />{!canAfford && <InsufficientBalanceWarning fee={fee} wallet={wallet} />}
      <p className="text-[10px] text-slate-500 mb-4 leading-relaxed">First pledge each season is free. Changing faction later routes CKB to the protocol treasury.</p><ModalActions canAfford={canAfford} onCancel={onCancel} onConfirm={onConfirm} />
    </div>
  </div>);
};

export default NationSwitchModal;
