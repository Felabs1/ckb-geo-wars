import { useState } from "react";

export interface PendingSwitch {
  nation: string;
  color: string;
  fee: number;
  rank: number | null;
}

export function useTacticalPanelState() {
  const [ckbBalance, setCkbBalance] = useState<bigint | null>(null);
  const [userLockHash, setUserLockHash] = useState<string | null>(null);
  const [userAddress, setUserAddress] = useState<string | null>(null);
  const [showFundFlow, setShowFundFlow] = useState(false);
  const [fundFlowAction, setFundFlowAction] = useState<"conquer" | "register" | null>(null);
  const [showNationPicker, setShowNationPicker] = useState(false);
  const [pendingSwitch, setPendingSwitch] = useState<PendingSwitch | null>(null);
  return { ckbBalance, setCkbBalance, userLockHash, setUserLockHash, userAddress, setUserAddress, showFundFlow, setShowFundFlow, fundFlowAction, setFundFlowAction, showNationPicker, setShowNationPicker, pendingSwitch, setPendingSwitch };
}
