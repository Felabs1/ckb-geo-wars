import { useCallback } from "react";
import { ccc } from "@ckb-ccc/connector-react";
import { getUserLockHash } from "../../chain";
import type { ChainIntegrationRefs } from "./useChainIntegrationRefs";
import { resolveUserAddress } from "./resolveUserAddress";

interface RefreshUserIdentityDeps {
  signer: ccc.Signer | undefined;
  refs: ChainIntegrationRefs;
}

export function useRefreshUserIdentity(deps: RefreshUserIdentityDeps) {
  return useCallback(async () => {
    if (!deps.signer) { deps.refs.userLockHashRef.current = null; deps.refs.userAddressRef.current = null; return; }
    deps.refs.userLockHashRef.current = await getUserLockHash(deps.signer);
    deps.refs.userAddressRef.current = await resolveUserAddress(deps.signer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps.* refs/setters are stable; array matches original recreation semantics
  }, [deps.signer]);
}
