import React from "react";
import BrandIcon from "./BrandIcon";
import StatusLine from "./StatusLine";

interface BrandMarkProps {
  isSimulating: boolean;
  hasPledged: boolean;
  myNation: string;
}

const BrandMark: React.FC<BrandMarkProps> = ({ isSimulating, hasPledged, myNation }) => (
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600 flex items-center justify-center font-bold text-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"><BrandIcon /></div>
    <div>
      <h1 className="text-xl font-bold tracking-wider text-slate-100">CKB GEO-WARS</h1>
      <StatusLine isSimulating={isSimulating} hasPledged={hasPledged} myNation={myNation} />
    </div>
  </div>
);

export default BrandMark;
