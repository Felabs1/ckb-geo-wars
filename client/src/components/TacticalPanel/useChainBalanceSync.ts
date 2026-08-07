import { useEffect } from "react";
import type { Dispatch, SetStateAction } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { getUserLockHash } from "../../chain";

interface ChainBalanceSyncDeps {
  signer: ccc.Signer | undefined;
  isSimulating: boolean;
  chainPending: boolean;
  setCkbBalance: Dispatch<SetStateAction<bigint | null>>;
  setUserLockHash: Dispatch<SetStateAction<string | null>>;
  setUserAddress: Dispatch<SetStateAction<string | null>>;
}

export function useChainBalanceSync(deps: ChainBalanceSyncDeps): void {
  useEffect(() => {
    if (!deps.signer || !deps.isSimulating) { deps.setCkbBalance(null); deps.setUserLockHash(null); deps.setUserAddress(null); return; }
    void deps.signer.getBalance().then(deps.setCkbBalance);
    void getUserLockHash(deps.signer).then(deps.setUserLockHash);
    void deps.signer.getRecommendedAddress().then(deps.setUserAddress).catch(() => deps.setUserAddress(null));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.signer, deps.isSimulating, deps.chainPending]);
}
