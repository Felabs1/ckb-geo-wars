import React from "react";
import { MAX_CITIZEN_TRIBUTE_SHARE, MIN_EMPIRE_FOR_TRIBUTE, TRIBUTE_RATE, PROTOCOL_FEE_RATE, KINGMAKER_BONUS_RATE } from "../../game/economy";

const RulesList: React.FC<{ isSimulating: boolean }> = ({ isSimulating }) => (
  <ul className="text-slate-400 space-y-1 mb-2 leading-relaxed list-none">
    <li>• Pay <span className="text-white">listed × 1.20</span> on conquest</li>
    <li>• Seller: payment − {PROTOCOL_FEE_RATE * 100}% protocol − {TRIBUTE_RATE * 100}% tribute</li>
    <li>• Tribute {TRIBUTE_RATE * 100}% total → Top 3 pools (post-conquest rank)</li>
    <li>• Need ≥{isSimulating ? "0.001 CKB" : `$${MIN_EMPIRE_FOR_TRIBUTE}`} empire; max {MAX_CITIZEN_TRIBUTE_SHARE * 100}% pool / citizen</li>
    <li>• Kingmaker: +{KINGMAKER_BONUS_RATE * 100}% if you knock nation off Top 3</li>
  </ul>
);

export default RulesList;
