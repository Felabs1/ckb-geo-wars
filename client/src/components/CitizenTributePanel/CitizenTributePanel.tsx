import React from "react";
import { useGame } from "../../game/GameContext";
import UnpledgedNotice from "./UnpledgedNotice";
import PanelHeader from "./PanelHeader";
import InfoText from "./InfoText";
import TributeEventBanner from "./TributeEventBanner";
import CitizenYieldList from "./CitizenYieldList";
import { resolveMyFlag } from "./resolveMyFlag";

const CitizenTributePanel: React.FC = () => {
  const { hasPledged, myNation, nations, citizenYieldRows, lastTributeEvent, topSuperpowers } = useGame();
  if (!hasPledged) return <UnpledgedNotice />;
  return (<div className="bg-slate-900 rounded-xl border border-slate-700 p-3 shrink-0">
    <PanelHeader flag={resolveMyFlag(nations, myNation)} myNation={myNation} isHotspot={topSuperpowers.includes(myNation)} />
    <InfoText />
    {lastTributeEvent && lastTributeEvent.nation === myNation && <TributeEventBanner event={lastTributeEvent} />}
    <CitizenYieldList rows={citizenYieldRows} />
  </div>);
};

export default CitizenTributePanel;
