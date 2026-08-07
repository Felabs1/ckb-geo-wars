import { ccc } from "@ckb-ccc/core";
/**
 * Bounded exception (see refactor plan): the CKB transaction-building chain is
 * inherently sequential and order-dependent on a single mutable `tx` object
 * (build -> maybe add cell deps -> complete inputs -> complete fee -> send).
 * Splitting these steps apart would risk silently reordering a real on-chain
 * transaction, so they stay together as one function.
 */
export async function buildSettleTx(c, signer, lock, data, previous, capacity) {
    const tx = ccc.Transaction.from({
        inputs: previous ? [{ previousOutput: previous.outPoint }] : [],
        outputs: [{ lock, capacity }],
        outputsData: [ccc.hexFrom(data)],
    });
    if (previous) {
        await tx.addCellDepsOfKnownScripts(c, ccc.KnownScript.AlwaysSuccess);
    }
    await tx.completeInputsByCapacity(signer);
    await tx.completeFeeBy(signer);
    return signer.sendTransaction(tx);
}
