export interface ParsedTxOutput {
  capacity: bigint;
  lockHash: string;
  hasGeoWarsType: boolean;
}

export interface ParsedTxOutputs {
  outputs: ParsedTxOutput[];
}
