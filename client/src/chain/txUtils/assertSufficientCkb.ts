import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { throwInsufficientCkb } from "./throwInsufficientCkb";

/** Minimum CKB balance for a chain tx (cell top-up + optional extra outputs + fee buffer). */
export async function assertSufficientCkb(signer: ccc.Signer, minCellCapacity: bigint, extraRequired = 0n): Promise<void> {
  const balance = await signer.getBalance();
  const required = minCellCapacity + extraRequired + 10_000_000_000n;
  chainDebug.step("Tx", "assertSufficientCkb", { balance, required, minCellCapacity, extraRequired });
  if (balance < required) await throwInsufficientCkb(required, balance);
}
