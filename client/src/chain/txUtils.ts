import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "./debugLog";

const SCRIPT_ERROR_MESSAGES: Record<number, string> = {
  1: "CKB sys error (wrong input/output index?)",
  2: "Territory data too short (redeploy contract — genesis mint support required)",
  3: "Invalid territory data (version/encoding)",
  4: "Invalid price markup (must be listed × 1.20)",
  5: "Owner unchanged (not a valid conquest)",
  6: "New owner cannot be unclaimed",
  7: "Home nation must be set (pledge first)",
  8: "Output cell capacity below minimum",
};

export function parseCkbTxError(err: unknown): string {
  const text =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : JSON.stringify(err);

  const scriptMatch = text.match(/Script.*?(-?\d+)/i);
  if (scriptMatch) {
    const code = Math.abs(parseInt(scriptMatch[1], 10));
    const hint = SCRIPT_ERROR_MESSAGES[code];
    if (hint) return `Type script rejected tx (code ${code}): ${hint}`;
  }

  if (/Insufficient/i.test(text)) {
    return "Not enough CKB — you need ~610 CKB per territory cell plus fees";
  }

  if (/lock/i.test(text) && /script/i.test(text)) {
    return "JoyID lock script rejected the tx — confirm the JoyID popup and ensure testnet CKB covers ~610 CKB per territory plus fees";
  }

  return text.length > 180 ? `${text.slice(0, 180)}…` : text;
}

/** Add Geo-Wars + AlwaysSuccess deps; JoyID deps added by the signer on prepare. */
export async function prepareGeoWarsTx(
  client: ccc.Client,
  tx: ccc.Transaction
): Promise<ccc.Transaction> {
  chainDebug.step("Tx", "prepareGeoWarsTx");
  await tx.addCellDepsOfKnownScripts(client, ccc.KnownScript.AlwaysSuccess);
  return tx;
}

/**
 * Sign via JoyID and broadcast.
 * NOTE: Do not dry-run before signing — JoyID prepareTransaction uses a dummy
 * witness placeholder; dry-run would always fail the lock script.
 */
export async function sendGeoWarsTx(
  signer: ccc.Signer,
  tx: ccc.Transaction,
  label = "tx"
): Promise<string> {
  chainDebug.step("Tx", `sendGeoWarsTx(${label}) start`, {
    inputs: tx.inputs.length,
    outputs: tx.outputs.length,
  });
  await prepareGeoWarsTx(signer.client, tx);
  try {
    const txHash = await signer.sendTransaction(tx);
    chainDebug.step("Tx", `sendGeoWarsTx(${label}) success`, { txHash });
    return txHash;
  } catch (err) {
    const parsed = parseCkbTxError(err);
    chainDebug.error("Tx", `sendGeoWarsTx(${label}) failed: ${parsed}`, err);
    throw new Error(parsed);
  }
}

/** Minimum CKB balance for a chain tx (cell top-up + optional extra outputs + fee buffer). */
export async function assertSufficientCkb(
  signer: ccc.Signer,
  minCellCapacity: bigint,
  extraRequired = 0n
): Promise<void> {
  const balance = await signer.getBalance();
  const required = minCellCapacity + extraRequired + 10_000_000_000n;
  chainDebug.step("Tx", "assertSufficientCkb", {
    balance,
    required,
    minCellCapacity,
    extraRequired,
  });
  if (balance < required) {
    const { formatShannonsAsCkb } = await import("./territoryData");
    const msg = `Need at least ${formatShannonsAsCkb(required)} on testnet (have ${formatShannonsAsCkb(balance)})`;
    chainDebug.error("Tx", msg);
    throw new Error(msg);
  }
}

export async function findTerritoryOutputIndex(
  client: ccc.Client,
  txHash: string,
  typeScript: ccc.Script
): Promise<number> {
  chainDebug.step("Tx", "findTerritoryOutputIndex", { txHash });
  const res = await client.getTransaction(txHash);
  if (!res?.transaction) {
    chainDebug.error("Tx", "registration tx not found on chain", undefined, {
      txHash,
    });
    throw new Error("Could not load registration tx from chain");
  }
  const idx = res.transaction.outputs.findIndex((o) => o.type?.eq(typeScript));
  if (idx < 0) {
    chainDebug.error("Tx", "territory output missing in registration tx", undefined, {
      txHash,
      outputCount: res.transaction.outputs.length,
    });
    throw new Error("Territory output not found in registration tx");
  }
  chainDebug.step("Tx", "findTerritoryOutputIndex found", { txHash, index: idx });
  return idx;
}
