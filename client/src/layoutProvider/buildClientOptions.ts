import { ccc } from "@ckb-ccc/connector-react";

export function buildClientOptions() {
  return [
    { name: "CKB Testnet", client: new ccc.ClientPublicTestnet() },
    { name: "CKB Mainnet", client: new ccc.ClientPublicMainnet() },
  ];
}
