import type { Dispatch, SetStateAction } from "react";
import { fikey, getReceiverPubkey, DEFAULT_CAP_CKB, DEFAULT_SESSION_HOURS, type FikeySession } from "../../fikey/session";
import { runBusyAction } from "./runBusyAction";

type ShowChainToastFn = (message: string, type: "info" | "success" | "warning" | "error") => void;

interface EnterGameHandlerDeps {
  setSession: Dispatch<SetStateAction<FikeySession | null>>;
  setBusy: Dispatch<SetStateAction<boolean>>;
  showChainToast: ShowChainToastFn;
  startLiveSession: (nation: string, address?: string) => void;
  myNation: string;
  address: string;
}

export function makeEnterGameHandler(deps: EnterGameHandlerDeps) {
  return () => runBusyAction(deps.setBusy, deps.showChainToast, async () => {
    const s = await fikey.startSession({ capCkb: DEFAULT_CAP_CKB, hours: DEFAULT_SESSION_HOURS, receiverPubkey: await getReceiverPubkey() });
    deps.setSession(s);
    deps.startLiveSession(deps.myNation, deps.address);
    deps.showChainToast("Session live — conquer away", "success");
  });
}
