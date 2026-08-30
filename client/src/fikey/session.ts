/**
 * Fikey session singleton for CKB Geo-Wars.
 *
 * The player connects Fikey, approves a spending cap once ("enter
 * game" = startSession), then every conquest is a silent Fiber micro-payment:
 * the game server quotes a price and mints the invoice (see
 * net/gameSocket's requestQuote), the client pays it via fikey.pay, and
 * conquer() references that payment. At close, cashOut returns the unspent
 * budget to the player's own CKB address; final territory state + payouts
 * settle on CKB via the game server.
 */
import { createFikeyConnect, type FikeySession } from "./connect";

export type { FikeySession };

/**
 * Point at the hosted Fikey deployment by default; override with a .env file
 * (REACT_APP_FIKEY_WALLET_URL / REACT_APP_FIKEY_RELAY_URL) to run fully local.
 */
const HOSTED = "https://157.230.48.69.sslip.io";

const WALLET_URL =
  process.env.REACT_APP_FIKEY_WALLET_URL ?? `${HOSTED}/wallet`;
const RELAY_URL = process.env.REACT_APP_FIKEY_RELAY_URL ?? HOSTED;

/**
 * The receiver node we open the payment channel to. Ask the relay rather than
 * hardcoding it: the hosted and local deployments run different receiver nodes,
 * and a stale pubkey means the channel opens against the wrong node (or stalls).
 */
let receiverPubkeyCache: string | null =
  process.env.REACT_APP_FIKEY_RECEIVER_PUBKEY ?? null;

export async function getReceiverPubkey(): Promise<string | undefined> {
  if (receiverPubkeyCache) return receiverPubkeyCache;
  try {
    const res = await fetch(`${RELAY_URL}/api/health`);
    const data = (await res.json()) as { receiverPubkey?: string };
    if (data.receiverPubkey) {
      receiverPubkeyCache = data.receiverPubkey;
      return receiverPubkeyCache;
    }
  } catch {
    // fall through — let the wallet use its own configured default
  }
  return undefined;
}

/** Default session terms when entering a game. */
export const DEFAULT_CAP_CKB = 300;
export const DEFAULT_SESSION_HOURS = 2;

export const fikey = createFikeyConnect({
  walletUrl: WALLET_URL,
  appName: "CKB Geo-Wars",
});
