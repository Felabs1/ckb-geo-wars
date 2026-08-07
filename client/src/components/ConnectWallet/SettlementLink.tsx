import React from "react";
import { TESTNET_EXPLORER_TX } from "../../chain/config";

interface SettlementLinkProps {
  tx: string;
  label: string;
}

const SettlementLink: React.FC<SettlementLinkProps> = ({ tx, label }) => (
  <a href={TESTNET_EXPLORER_TX(tx)} target="_blank" rel="noreferrer" className="text-[11px] text-emerald-400 underline font-mono">{label}</a>
);

export default SettlementLink;
