export interface SettlementResult {
  txHash: string;
  tiles: number;
  /** True when this settlement created the state cell for the first time. */
  created: boolean;
  /** Type ID args identifying the state cell — pin these (see stateTypeArgs.ts). */
  typeArgs: string;
}
