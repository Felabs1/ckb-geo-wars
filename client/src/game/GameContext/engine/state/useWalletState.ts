import { useState } from "react";

export function useWalletState() {
  const [wallet, setWallet] = useState(10.0);
  const [totalYield, setTotalYield] = useState(0);
  const [protocolTreasury, setProtocolTreasury] = useState(0);
  return { wallet, setWallet, totalYield, setTotalYield, protocolTreasury, setProtocolTreasury };
}
