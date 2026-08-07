import React, { useState } from "react";
import { useGame } from "../../game/GameContext";
import type { FikeySession } from "../../fikey/session";
import { useSessionSync } from "./useSessionSync";
import { makeConnectHandler } from "./makeConnectHandler";
import { makeEnterGameHandler } from "./makeEnterGameHandler";
import { makeCashOutHandler } from "./makeCashOutHandler";
import { formatCkb } from "./formatCkb";
import ConnectButton from "./ConnectButton";
import LiveSessionBadge from "./LiveSessionBadge";
import ReadyToEnterView from "./ReadyToEnterView";

/**
 * The player's wallet control — powered by Fikey (not JoyID). Connect once,
 * then "Enter Game" approves a spending cap and opens the live session; every
 * conquest is a silent Fiber micro-payment. Cash Out closes the session and
 * returns the unspent budget to the player's own CKB address.
 */
const ConnectWallet: React.FC = () => {
  const { hasPledged, myNation, liveSessionActive, startLiveSession, endLiveSession, settleGame, settlementTx, showChainToast } = useGame();
  const [address, setAddress] = useState(""); const [session, setSession] = useState<FikeySession | null>(null); const [busy, setBusy] = useState(false);
  useSessionSync(setAddress, setSession); const connect = makeConnectHandler(setAddress, setBusy, showChainToast);
  const enterGame = makeEnterGameHandler({ setSession, setBusy, showChainToast, startLiveSession, myNation, address }); const cashOut = makeCashOutHandler({ setSession, setBusy, showChainToast, settleGame, endLiveSession });
  if (!address) return <ConnectButton busy={busy} onConnect={connect} />;
  if (liveSessionActive && session) return <LiveSessionBadge address={address} remaining={formatCkb(session.remaining)} cap={formatCkb(session.cap)} busy={busy} onCashOut={cashOut} settlementTx={settlementTx} />;
  return <ReadyToEnterView address={address} busy={busy} hasPledged={hasPledged} onEnterGame={enterGame} settlementTx={settlementTx} />;
};

export default ConnectWallet;
