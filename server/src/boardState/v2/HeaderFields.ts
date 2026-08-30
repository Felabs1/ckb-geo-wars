export interface HeaderFields {
  flags: number;
  seasonId: number;
  ts: number;
  epoch: number;
  conquestCount: number;
  accruedProtocol: bigint;
  accruedOwners: bigint;
  /** 32 bytes. */
  roundRoot: Uint8Array;
}
