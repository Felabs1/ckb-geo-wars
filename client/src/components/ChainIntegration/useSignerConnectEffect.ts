import { useEffect } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../../chain";
import { refreshAndSyncOnSignerConnect } from "./refreshAndSyncOnSignerConnect";

interface SignerConnectDeps {
  signer: ccc.Signer | undefined;
  isSimulating: boolean;
  syncFromChain: (reason?: string) => Promise<void>;
  refreshUserIdentity: () => Promise<void>;
}

export function useSignerConnectEffect(deps: SignerConnectDeps): void {
  useEffect(() => {
    if (!deps.signer || !deps.isSimulating) return;
    chainDebug.step("Bridge", "signer connected — syncing");
    void refreshAndSyncOnSignerConnect(deps.refreshUserIdentity, deps.syncFromChain);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.signer, deps.isSimulating, deps.syncFromChain, deps.refreshUserIdentity]);
}
