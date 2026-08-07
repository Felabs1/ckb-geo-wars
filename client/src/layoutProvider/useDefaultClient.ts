import { useMemo } from "react";
import { ccc } from "@ckb-ccc/connector-react";

export function useDefaultClient() {
  return useMemo(() => {
    return process.env.REACT_APP_IS_MAINNET === "true" ? new ccc.ClientPublicMainnet() : new ccc.ClientPublicTestnet();
  }, []);
}
