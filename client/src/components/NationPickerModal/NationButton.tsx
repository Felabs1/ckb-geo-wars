import React from "react";
import { getHotspotRank, getSwitchFee } from "../../game/allegiance";
import RankBadge from "./RankBadge";
import FeeLabel from "./FeeLabel";
import { resolveActiveButtonStyle } from "./resolveActiveButtonStyle";
import { resolveNationButtonClassName } from "./resolveNationButtonClassName";

interface NationButtonProps {
  nation: string;
  data: { id: string; color: string; flag: string };
  isActive: boolean;
  hasPledged: boolean;
  topSuperpowers: string[];
  onSelect: (nation: string, color: string) => void;
}

const NationButton: React.FC<NationButtonProps> = ({ nation, data, isActive, hasPledged, topSuperpowers, onSelect }) => {
  const rank = getHotspotRank(nation, topSuperpowers);
  const switchFee = hasPledged ? getSwitchFee(nation, topSuperpowers) : 0;
  const shortName = nation.length > 10 ? `${nation.substring(0, 8)}…` : nation;
  return (<button type="button" onClick={() => !isActive && onSelect(nation, data.color)} disabled={isActive} className={resolveNationButtonClassName(isActive)} style={resolveActiveButtonStyle(isActive, data.color)}>
    {rank !== null && <RankBadge rank={rank} />}
    <span className="text-2xl leading-none mb-1">{data.flag}</span><span className="text-[10px] text-slate-200 text-center leading-tight line-clamp-2 w-full px-0.5">{shortName}</span>
    <FeeLabel isActive={isActive} hasPledged={hasPledged} switchFee={switchFee} />
  </button>);
};

export default NationButton;
