import type { FundFlowTransfer, WalletRef } from "../../game/fundFlowTypes";
import { transfer } from "./transfer";

export function pushProtocolFeeFlow(flows: FundFlowTransfer[], buyer: WalletRef, protocol: WalletRef, protocolFeeShannons: bigint): void {
  flows.push(transfer(buyer, protocol, protocolFeeShannons, "game-ledger", "1% protocol fee"));
}
