import type { Dispatch, SetStateAction } from "react";
import { fikey, type FikeySession } from "../../fikey/session";
import { runBusyAction } from "./runBusyAction";

type ShowChainToastFn = (message: string, type: "info" | "success" | "warning" | "error") => void;

interface CashOutHandlerDeps {
  setSession: Dispatch<SetStateAction<FikeySession | null>>;
  setBusy: Dispatch<SetStateAction<boolean>>;
  showChainToast: ShowChainToastFn;
  settleGame: () => void;
  endLiveSession: () => void;
}

/**
 * Ordering matters: 1) settle the game board on CKB (server-signed anchor
 * cell, broadcast to all players), THEN 2) close the Fiber channel (budget
 * returns to the player's own address). Reversing this would close the
 * payment channel before the board is anchored on chain.
 */
export function makeCashOutHandler(deps: CashOutHandlerDeps) {
  return () => runBusyAction(deps.setBusy, deps.showChainToast, async () => {
    deps.settleGame();
    const { settlementTx: moneyTx } = await fikey.cashOut();
    deps.endLiveSession();
    deps.setSession(null);
    deps.showChainToast(moneyTx ? "Settled on-chain — budget returned" : "Session closed", "success");
  });
}
