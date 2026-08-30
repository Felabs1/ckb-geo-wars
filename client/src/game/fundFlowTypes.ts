export type FundFlowKind = "on-chain" | "game-ledger";

/** Role of a wallet in a fund flow. Code branches on this, never on `label` —
 *  the label is display copy and must stay free to change. */
export type WalletKind = "user" | "protocol" | "unclaimed" | "other";

export interface WalletRef {
  label: string;
  /** Lock hash (0x…) or virtual id for protocol / demo wallets. */
  lockHash: string;
  kind: WalletKind;
  /** CKB address when available. */
  address?: string;
}

export interface FundFlowTransfer {
  from: WalletRef;
  to: WalletRef;
  /** Amount in shannons when on-chain; game-ledger may use amountGame instead. */
  amountShannons: bigint;
  /** Game-unit float (CKB in testnet, $ in demo). */
  amountGame: number;
  kind: FundFlowKind;
  note?: string;
}

export interface FundFlowRecord {
  id: string;
  title: string;
  txHash?: string;
  explorerUrl?: string;
  timestamp: number;
  transfers: FundFlowTransfer[];
}
