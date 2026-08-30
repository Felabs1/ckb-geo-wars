import { ccc } from "@ckb-ccc/core";
import { FoundStateCell, getStateTypeScript } from "../boardState/index.js";
import { safeFeeRate, withRetry } from "../ckb/index.js";

/** Args for a Type ID we do not know yet: right size, so capacity and fee are
 *  computed correctly before the real value is derived from inputs[0]. */
const PLACEHOLDER_TYPE_ARGS = `0x${"00".repeat(32)}`;

export interface SettleTxResult {
  txHash: string;
  /** The Type ID args the state cell now carries. */
  typeArgs: string;
}

/**
 * Bounded exception (see refactor plan): the CKB transaction-building chain is
 * inherently sequential and order-dependent on a single mutable `tx` object
 * (build -> cell deps -> complete inputs -> derive Type ID -> carry the round
 * log -> complete fee -> send). The Type ID step in particular MUST sit
 * between input completion and fee completion: its args are a hash of
 * inputs[0], which does not exist until inputs are completed, and changing
 * the output afterwards would invalidate the fee. Splitting these steps
 * apart would risk silently reordering a real on-chain transaction, so they
 * stay together as one function.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export async function buildSettleTx(
  c: ccc.Client,
  signer: ccc.Signer,
  lock: ccc.Script,
  data: Uint8Array,
  previous: FoundStateCell | null,
  capacity: bigint,
  roundLogBytes: Uint8Array
): Promise<SettleTxResult> {
  const existingTypeArgs = previous?.type?.args ?? null;
  const tx = ccc.Transaction.from({
    inputs: previous ? [{ previousOutput: previous.outPoint }] : [],
    outputs: [
      {
        lock,
        capacity,
        type: await getStateTypeScript(c, existingTypeArgs ?? PLACEHOLDER_TYPE_ARGS),
      },
    ],
    outputsData: [ccc.hexFrom(data)],
  });

  // Only a pre-migration cell needs this dep — the settler's own secp256k1 dep
  // is added by the signer during prepareTransaction.
  if (previous && !previous.type) {
    await tx.addCellDepsOfKnownScripts(c, ccc.KnownScript.AlwaysSuccess);
  }

  await tx.completeInputsByCapacity(signer);

  let typeArgs = existingTypeArgs;
  if (!typeArgs) {
    const first = tx.inputs[0];
    if (!first) throw new Error("settlement tx has no inputs — cannot derive Type ID");
    typeArgs = ccc.hashTypeId(first, 0);
    tx.outputs[0].type = await getStateTypeScript(c, typeArgs);
  }

  // The round log this settlement replays, committed via output_type on the
  // state cell's own witness slot (index 0 — output[0] is always the new
  // state cell, whether or not input[0] happens to be the previous one).
  // board state v2's header.round_root is this same log's hash, so the two
  // must never disagree — see boardState/v2/encodeBoardStateV2.ts.
  tx.setWitnessArgs(0, ccc.WitnessArgs.from({ outputType: ccc.hexFrom(roundLogBytes) }));

  await tx.completeFeeBy(signer, await safeFeeRate(c));
  // Retrying send_transaction with the identical tx is safe on a UTXO chain —
  // its inputs can only ever be consumed once, so a resubmit of an
  // already-accepted tx is a no-op, not a double-spend.
  const txHash = await withRetry(() => signer.sendTransaction(tx), { attempts: 3, baseDelayMs: 1000 });
  return { txHash, typeArgs };
}
