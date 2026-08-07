import { ccc } from "@ckb-ccc/connector-react";
import { ParsedTxOutput } from "./ParsedTxOutputs";

type TxOutput = ccc.Transaction["outputs"][number];

export function mapTxOutput(output: TxOutput, typeScript: ccc.Script): ParsedTxOutput {
  const lockHash = output.lock.hash();
  return {
    capacity: output.capacity,
    lockHash: typeof lockHash === "string" ? lockHash : String(lockHash),
    hasGeoWarsType: Boolean(output.type?.eq(typeScript)),
  };
}
