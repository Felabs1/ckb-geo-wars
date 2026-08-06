/**
 * Vendored from @fikey/connect (packages/connect/src/protocol.ts) — the fikey
 * monorepo package is private/unbuilt, and geo-wars is a separate CRA repo, so
 * we copy the two dependency-free source files here. Keep in sync if the SDK
 * protocol changes.
 *
 * postMessage protocol shared between the game (via this SDK) and the Fikey
 * wallet keychain (a separate origin embedded as an iframe). Keys never cross
 * this boundary — only addresses, session status, and payment results do.
 */

//15665813
export const FIKEY_CHANNEL = "fikey";

export type FikeyMethod =
  | "init"
  | "connect"
  | "getAccount"
  | "getSession"
  | "startSession"
  | "pay"
  | "cashOut"
  | "disconnect";

export interface FikeyRequest {
  channel: typeof FIKEY_CHANNEL;
  kind: "request";
  id: number;
  method: FikeyMethod;
  params?: unknown;
}

export interface FikeyResponse {
  channel: typeof FIKEY_CHANNEL;
  kind: "response";
  id: number;
  result?: unknown;
  error?: string;
}

export interface FikeyControl {
  channel: typeof FIKEY_CHANNEL;
  kind: "control";
  action: "ready" | "show" | "hide";
}

export interface FikeyEvent {
  channel: typeof FIKEY_CHANNEL;
  kind: "event";
  event: "account" | "session" | "progress";
  data?: unknown;
}

export type FikeyMessage = FikeyRequest | FikeyResponse | FikeyControl | FikeyEvent;

export interface FikeyAccount {
  address: string;
}

export interface FikeySession {
  active: boolean;
  cap: string;
  spent: string;
  remaining: string;
  expiresAt: number;
}

export interface StartSessionParams {
  capCkb?: number;
  hours?: number;
  receiverPubkey?: string;
}

export interface PayParams {
  invoice: string;
  amountCkb?: number;
}

export interface PayResult {
  ok: boolean;
  ms?: number;
  error?: string;
}

export interface CashOutResult {
  settlementTx?: string;
}

export function isFikeyMessage(value: unknown): value is FikeyMessage {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as { channel?: unknown }).channel === FIKEY_CHANNEL
  );
}
