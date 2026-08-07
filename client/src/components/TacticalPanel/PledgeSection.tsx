import React from "react";
import PledgeStepButton from "./PledgeStepButton";
import HomeNationBadge from "./HomeNationBadge";
import HotspotBanner from "./HotspotBanner";

export interface PledgeSectionProps {
  hasPledged: boolean;
  isHotspot: boolean;
  myNation: string;
  myNationColor: string;
  flag?: string;
  onOpenPicker: () => void;
}

const PledgeSection: React.FC<PledgeSectionProps> = (p) => (
  <>
    {!p.hasPledged ? <PledgeStepButton onClick={p.onOpenPicker} /> : <HomeNationBadge myNation={p.myNation} myNationColor={p.myNationColor} flag={p.flag} onChange={p.onOpenPicker} />}
    {p.isHotspot && <HotspotBanner />}
  </>
);

export default PledgeSection;
