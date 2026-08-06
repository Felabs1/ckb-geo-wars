import React, { useEffect, useState } from "react";
import { useGame } from "../game/GameContext";
import {
  fikey,
  getReceiverPubkey,
  DEFAULT_CAP_CKB,
  DEFAULT_SESSION_HOURS,
  type FikeySession,
} from "../fikey/session";
import { truncateAddress } from "../utils/stringUtils";

/**
 * The player's wallet control — powered by Fikey (not JoyID). Connect once,
 * then "Enter Game" approves a spending cap and opens the live session; every
 * conquest is a silent Fiber micro-payment. Cash Out closes the session and
 * returns the unspent budget to the player's own CKB address.
 */
const ConnectWallet: React.FC = () => {
  const {
    hasPledged,
    myNation,
    liveSessionActive,
    startLiveSession,
    endLiveSession,
    settleGame,
    settlementTx,
    showChainToast,
  } = useGame();

  const [address, setAddress] = useState<string>("");
  const [session, setSession] = useState<FikeySession | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const off = fikey.on("session", (data) => setSession(data as FikeySession));
    const acc = fikey.getAccount();
    if (acc) setAddress(acc.address);
    // Resume a session that survived a reload (keyless).
    void fikey
      .getSession()
      .then((s) => {
        if (s.active) setSession(s);
      })
      .catch(() => {});
    return off;
  }, []);

  const toastErr = (err: unknown) =>
    showChainToast(err instanceof Error ? err.message : "Wallet error", "error");

  const connect = async () => {
    setBusy(true);
    try {
      const acc = await fikey.connect();
      setAddress(acc.address);
    } catch (err) {
      toastErr(err);
    } finally {
      setBusy(false);
    }
  };

  const enterGame = async () => {
    setBusy(true);
    try {
      const s = await fikey.startSession({
        capCkb: DEFAULT_CAP_CKB,
        hours: DEFAULT_SESSION_HOURS,
        // Discovered from the relay so we always open the channel to whichever
        // receiver node that deployment actually runs.
        receiverPubkey: await getReceiverPubkey(),
      });
      setSession(s);
      startLiveSession(myNation, address);
      showChainToast("Session live — conquer away", "success");
    } catch (err) {
      toastErr(err);
    } finally {
      setBusy(false);
    }
  };

  const cashOut = async () => {
    setBusy(true);
    try {
      // 1) settle the game board on CKB (server-signed anchor cell — broadcast
      //    to all players), then 2) close my Fiber channel (budget → my address).
      settleGame();
      const { settlementTx: moneyTx } = await fikey.cashOut();
      endLiveSession();
      setSession(null);
      showChainToast(
        moneyTx ? "Settled on-chain — budget returned" : "Session closed",
        "success"
      );
    } catch (err) {
      toastErr(err);
    } finally {
      setBusy(false);
    }
  };

  const explorer = (tx: string) =>
    `https://testnet.explorer.nervos.org/transaction/${tx}`;

  const ckb = (shannonStr: string) => (Number(shannonStr) / 1e8).toFixed(2);

  // Not connected → connect Fikey.
  if (!address) {
    return (
      <div className="flex">
        <button
          type="button"
          disabled={busy}
          className="cursor-pointer rounded-lg border border-emerald-500/50 transition-colors flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white gap-2 text-sm font-bold h-10 px-4 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
          onClick={connect}
        >
          {busy ? "Connecting…" : "Connect Fikey"}
        </button>
      </div>
    );
  }

  // Connected + live session → budget + cash out.
  if (liveSessionActive && session) {
    return (
      <div className="flex items-center gap-2">
        <div className="rounded-lg border border-emerald-500/40 bg-slate-800 h-10 px-3 flex flex-col justify-center">
          <div className="text-sm font-semibold font-mono text-emerald-400">
            {ckb(session.remaining)} / {ckb(session.cap)} CKB
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            {truncateAddress(address, 10, 6)}
          </div>
        </div>
        <button
          type="button"
          disabled={busy}
          className="cursor-pointer rounded-lg border border-slate-600 transition-colors flex items-center justify-center bg-slate-800 hover:bg-slate-700 disabled:opacity-60 text-white text-sm h-10 px-4"
          onClick={cashOut}
        >
          {busy ? "Settling…" : "End Game & Cash Out"}
        </button>
        {settlementTx && (
          <a
            href={explorer(settlementTx)}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-emerald-400 underline font-mono"
          >
            settled ✓
          </a>
        )}
      </div>
    );
  }

  // Connected, no live session → enter game (needs a pledged nation).
  return (
    <div className="flex items-center gap-2">
      <div className="rounded-lg border border-slate-600 bg-slate-800 h-10 px-3 flex items-center">
        <span className="text-[11px] text-slate-300 font-mono">
          {truncateAddress(address, 10, 6)}
        </span>
      </div>
      <button
        type="button"
        disabled={busy || !hasPledged}
        title={hasPledged ? "" : "Pledge a nation first"}
        className="cursor-pointer rounded-lg border border-emerald-500/50 transition-colors flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white gap-2 text-sm font-bold h-10 px-4"
        onClick={enterGame}
      >
        {busy ? "Entering…" : hasPledged ? "Enter Game" : "Pledge to Enter"}
      </button>
      {settlementTx && (
        <a
          href={explorer(settlementTx)}
          target="_blank"
          rel="noreferrer"
          className="text-[11px] text-emerald-400 underline font-mono"
        >
          last settlement ✓
        </a>
      )}
    </div>
  );
};

export default ConnectWallet;
