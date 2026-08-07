import { ccc } from "@ckb-ccc/core";
import { CKB_RPC_URL } from "./config.js";
export function client() {
    return new ccc.ClientPublicTestnet({ url: CKB_RPC_URL });
}
