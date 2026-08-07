import React from "react";
import ModalHeader from "./ModalHeader";
import NationButton from "./NationButton";

interface NationPickerModalProps {
  title: string;
  subtitle: string;
  nations: Record<string, { id: string; color: string; flag: string }>;
  sortedNations: string[];
  myNation: string;
  hasPledged: boolean;
  topSuperpowers: string[];
  onSelect: (nation: string, color: string) => void;
  onClose: () => void;
}

const NationPickerModal: React.FC<NationPickerModalProps> = ({ title, subtitle, nations, sortedNations, myNation, hasPledged, topSuperpowers, onSelect, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
    <div className="bg-slate-900 border border-slate-600 rounded-t-2xl sm:rounded-xl shadow-2xl w-full sm:max-w-lg max-h-[85vh] flex flex-col" role="dialog" aria-labelledby="nation-picker-title" onClick={(e) => e.stopPropagation()}>
      <ModalHeader title={title} subtitle={subtitle} onClose={onClose} />
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar min-h-0"><div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {sortedNations.map((nation) => <NationButton key={nation} nation={nation} data={nations[nation]} isActive={nation === myNation} hasPledged={hasPledged} topSuperpowers={topSuperpowers} onSelect={onSelect} />)}
      </div></div>
    </div>
  </div>
);

export default NationPickerModal;
