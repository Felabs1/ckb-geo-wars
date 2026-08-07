import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { prepareGeoWarsTx } from "./prepareGeoWarsTx";
import { handleSendTxError } from "./handleSendTxError";

/**
 * Sign via JoyID and broadcast.
 * NOTE: Do not dry-run before signing — JoyID prepareTransaction uses a dummy
 * witness placeholder; dry-run would always fail the lock script.
 */
export async function sendGeoWarsTx(signer: ccc.Signer, tx: ccc.Transaction, label = "tx"): Promise<string> {
  chainDebug.step("Tx", `sendGeoWarsTx(${label}) start`, { inputs: tx.inputs.length, outputs: tx.outputs.length });
  await prepareGeoWarsTx(signer.client, tx);
  try {
    const txHash = await signer.sendTransaction(tx);
    chainDebug.step("Tx", `sendGeoWarsTx(${label}) success`, { txHash });
    return txHash;
  } catch (err) { return handleSendTxError(err, label); }
}
