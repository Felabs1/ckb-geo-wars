import type { Dispatch, SetStateAction } from "react";
import { fikey } from "../../fikey/session";
import { runBusyAction } from "./runBusyAction";

type ShowChainToastFn = (message: string, type: "info" | "success" | "warning" | "error") => void;

export function makeConnectHandler(setAddress: Dispatch<SetStateAction<string>>, setBusy: Dispatch<SetStateAction<boolean>>, showChainToast: ShowChainToastFn) {
  return () => runBusyAction(setBusy, showChainToast, async () => {
    const acc = await fikey.connect();
    setAddress(acc.address);
  });
}
