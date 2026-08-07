import React from "react";
import TacticalPanel from "../components/TacticalPanel";
import TransactionLog from "../components/TransactionLog";
import RightColumnPanels from "./RightColumnPanels";

const TacticalColumn: React.FC = () => (
  <div className="lg:col-span-4 flex flex-col gap-2 h-full min-h-0">
    <div className="shrink-0"><TacticalPanel /></div>
    <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 flex flex-col gap-2">
      <RightColumnPanels />
      <div className="shrink-0 h-32 min-h-[7rem]"><TransactionLog /></div>
    </div>
  </div>
);

export default TacticalColumn;
