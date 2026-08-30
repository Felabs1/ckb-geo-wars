import React from "react";
import ConnectWallet from "../ConnectWallet";
import { useGame } from "../../game/GameContext";
import BrandMark from "./BrandMark";
import StatsBar from "./StatsBar";

const Header: React.FC = () => {
  const { wallet, totalYield, ownedValue, liveSessionActive, hasPledged, myNation } = useGame();
  return (<header className="bg-slate-900 border-b border-slate-700 p-3 flex justify-between items-center shadow-lg z-20 shrink-0">
    <BrandMark liveSession={liveSessionActive} hasPledged={hasPledged} myNation={myNation} />
    <div className="flex items-center gap-4">
      <StatsBar ownedValue={ownedValue} totalYield={totalYield} wallet={wallet} liveSession={liveSessionActive} />
      <ConnectWallet />
    </div>
  </header>);
};

export default Header;
