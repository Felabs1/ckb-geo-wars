import { useEffect } from "react";
import type { Dispatch, SetStateAction } from "react";
import { fikey, type FikeySession } from "../../fikey/session";
import { resumeSession } from "./resumeSession";

export function useSessionSync(setAddress: Dispatch<SetStateAction<string>>, setSession: Dispatch<SetStateAction<FikeySession | null>>): void {
  useEffect(() => {
    const off = fikey.on("session", (data) => setSession(data as FikeySession));
    const acc = fikey.getAccount();
    if (acc) setAddress(acc.address);
    void resumeSession(setSession);
    return off;
  }, [setAddress, setSession]);
}
