import { ccc } from "@ckb-ccc/connector-react";

export function requireSignerAndClient(signer: ccc.Signer | undefined, client: ccc.Client | undefined): { signer: ccc.Signer; client: ccc.Client } {
  if (!signer || !client) throw new Error("Connect JoyID first");
  return { signer, client };
}
